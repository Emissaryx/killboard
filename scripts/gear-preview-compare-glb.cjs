'use strict';
// Independent offline metadata diagnostic. No game data, network calls or third-party source.
function inspectGltf(doc) {
  if (!doc || doc.asset?.version !== '2.0') throw new Error('Expected glTF 2.0 JSON');
  const nodes = doc.nodes ?? [], meshes = doc.meshes ?? [], skins = doc.skins ?? [];
  const regions = { war_mesh_id: new Set(), part_id: new Set() };
  let unmapped = 0;
  const meshNodes = [];
  for (const [i,node] of nodes.entries()) {
    if (node.mesh == null) continue;
    const mesh = meshes[node.mesh];
    if (!mesh) throw new Error(`Node ${i} references missing mesh ${node.mesh}`);
    const parents = nodes.filter(n => n.children?.includes(i));
    const found = {};
    for (const key of Object.keys(regions)) {
      // Report all locations and scopes; the actual loader may promote mesh or primitive extras.
      const values = [...new Set([node, mesh, ...(mesh.primitives ?? []), ...parents].flatMap(x => Number.isInteger(x.extras?.[key]) ? [x.extras[key]] : []))].sort((a,b)=>a-b);
      for (const v of values) regions[key].add(v);
      if (values.length) found[key] = values;
    }
    if (!Object.keys(found).length) unmapped++;
    meshNodes.push({node: i, name: node.name ?? null, meshName: mesh.name ?? null, skin: node.skin ?? null, regions: found});
  }
  const jointNames = new Set(), missingJointNames = [];
  const skinDetails = skins.map((skin,i) => {
    const names = (skin.joints ?? []).map(j => {
      const name = nodes[j]?.name;
      if (!name) missingJointNames.push({skin:i,node:j});
      else jointNames.add(name);
      return name ?? null;
    });
    return {joints:names, inverseBindMatrices:skin.inverseBindMatrices ?? null,skeleton:skin.skeleton ?? null};
  });
  const rootIndices = (doc.scenes?.[doc.scene ?? 0]?.nodes ?? []);
  return {
    regionIds:Object.fromEntries(Object.entries(regions).map(([k,v])=>[k,[...v].sort((a,b)=>a-b)])),
    unmappedMeshNodes:unmapped,meshNodes,skinDetails,jointNames:[...jointNames].sort(),missingJointNames,
    roots:rootIndices.map(i=>({name:nodes[i]?.name ?? null,matrix:nodes[i]?.matrix ?? null,rotation:nodes[i]?.rotation ?? null,scale:nodes[i]?.scale ?? null,translation:nodes[i]?.translation ?? null})),
    materials:(doc.materials ?? []).map(m=>({name:m.name ?? null,alphaMode:m.alphaMode ?? 'OPAQUE',alphaCutoff:m.alphaCutoff ?? null,doubleSided:!!m.doubleSided,roughness:m.pbrMetallicRoughness?.roughnessFactor ?? 1,metallic:m.pbrMetallicRoughness?.metallicFactor ?? 1,extensions:Object.keys(m.extensions ?? {}).sort(),normalMap:m.normalTexture != null})),
    clips:(doc.animations ?? []).map(a=>({name:a.name ?? null,channels:a.channels?.length ?? 0})),
    extensionsUsed:doc.extensionsUsed ?? [],
  };
}

function compareReports(left,right) {
  const diff=(a,b)=>({shared:a.filter(x=>b.includes(x)),leftOnly:a.filter(x=>!b.includes(x)),rightOnly:b.filter(x=>!a.includes(x))});
  return {jointNames:diff(left.jointNames,right.jointNames),regionIds:diff([...new Set(Object.values(left.regionIds).flat())].sort((a,b)=>a-b),[...new Set(Object.values(right.regionIds).flat())].sort((a,b)=>a-b)),note:'Matching numeric region IDs or joint names are evidence, not proof of equivalent geometry, bind matrices, coordinate systems, texture recipes or renderer compatibility.'};
}

function selfTest() {
  const a=inspectGltf({asset:{version:'2.0'},nodes:[{name:'Root',children:[1],extras:{war_mesh_id:23}},{name:'Hair',mesh:0,skin:0},{name:'Head'}],meshes:[{primitives:[{}]}],skins:[{joints:[2]}],scenes:[{nodes:[0]}]});
  const b=inspectGltf({asset:{version:'2.0'},nodes:[{name:'Hair',mesh:0,extras:{part_id:23}},{name:'Head'},{name:'Neck'}],meshes:[{primitives:[{extras:{part_id:24}}]}],skins:[{joints:[1,2]}]});
  const c=compareReports(a,b);
  const checks=[a.regionIds.war_mesh_id.join()==='23',b.regionIds.part_id.join()==='23,24',a.unmappedMeshNodes===0,c.regionIds.shared.join()==='23',c.regionIds.rightOnly.join()==='24',c.jointNames.shared.join()==='Head',c.jointNames.rightOnly.join()==='Neck',a.roots[0].name==='Root'];
  try {inspectGltf({asset:{version:'1.0'}});checks.push(false)} catch {checks.push(true)}
  try {inspectGltf({asset:{version:'2.0'},nodes:[{mesh:99}]});checks.push(false)} catch {checks.push(true)}
  if(checks.some(x=>!x)) throw new Error('Self-test failed');
  return `${checks.length} synthetic checks passed`;
}

const fs = require('node:fs');
function readGLB(file) {
  const buf = fs.readFileSync(file);
  if (buf.length < 20 || buf.readUInt32LE(0)!==0x46546c67 || buf.readUInt32LE(4)!==2 || buf.readUInt32LE(8)!==buf.length) throw new Error('Invalid GLB 2.0: '+file);
  const size=buf.readUInt32LE(12);
  if (buf.readUInt32LE(16)!==0x4e4f534a || size>buf.length-20 || size%4!==0) throw new Error('Invalid GLB JSON chunk: '+file);
  return JSON.parse(buf.subarray(20,20+size).toString('utf8'));
}
if (require.main===module) {
  try {
    const args=process.argv.slice(2);
    if (args.length===1 && args[0]==='--self-test') console.log(selfTest());
    else {
      if (args.length!==2) throw new Error('Usage: node scripts/gear-preview-compare-glb.cjs <wartool.glb> <reference.glb> or --self-test');
      const left=inspectGltf(readGLB(args[0])), right=inspectGltf(readGLB(args[1]));
      console.log(JSON.stringify({left,right,comparison:compareReports(left,right)},null,2));
    }
  } catch (e) { console.error(e.message); process.exitCode=1; }
}
module.exports={inspectGltf,compareReports,readGLB};
