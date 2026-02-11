
// SCENE : ARRAY OF MESHES, associated with
//  - a shader
//  - a scale (factor)
//  - an orientation (angles in degree/axis of rotation)
//  - a position
//  - a color
//  - a display mode ('f' for faces; 'e' for edges; 'v' for vertices)

scene = [
    {mesh:"quad",    shader:"lambert", 
        scale:0.7, rx:0.0, ry:0.0, rz:0.0,  position:[0.0, 0.0, 0.0], 
        color:[0.4,0.4,0.4], alpha: 1.0, mode:'f'},
    {mesh:"bunny",   shader:"phong",   
        scale:0.8, rx:0.0, ry:0.0, rz:90.0,  position:[0.0,0.2,0.0], 
        color:[0.9,0.7,0.1], alpha: 1.0, mode:'f'},
    {mesh:"bunny",   shader:"wire",   
        scale:0.8, rx:0.0, ry:0.0, rz:90.0,  position:[0.0,0.2,0.0], 
        color:[0.4,0.4,0.4], alpha: 0.1, mode:'e'},
    {mesh:"porsche", shader:"lambert",   
        scale:1.0, rx:0.0, ry:0.0, rz:45.0,  position:[ 0.7, 0.4, 0.0], 
        color:[0.8,0.3,0.1], alpha: 0.7, mode:'f'},
    {mesh:"porsche", shader:"wire",   
        scale:1.0, rx:0.0, ry:0.0, rz:45.0,  position:[ 0.7, 0.4, 0.0], 
        color:[0.0,0.0,0.0], alpha: 0.1, mode:'e'},
    {mesh:"mustang", shader:"lambert", 
        scale:1.0, rx:0.0, ry:0.0, rz:-20.0, position:[ -0.7, 0.4, 0.0], 
        color:[0.5,0.5,0.9], alpha: 0.7, mode:'f'},
    {mesh:"mustang", shader:"wire",    
        scale:1.0, rx:0.0, ry:0.0, rz:-20.0, position:[ -0.7, 0.4, 0.0], 
        color:[0.3,0.3,0.3], alpha: 0.1, mode:'e'},
    {mesh:"sphere",   shader:"lambert",   
        scale:0.8, rx:0.0, ry:0.0, rz:90.0,  position:[0.6,-0.7,0.0], 
        color:[0.9,0.2,0.9], alpha: 0.8, mode:'f'},
    {mesh:"sphere",   shader:"wire",   
        scale:0.8, rx:0.0, ry:0.0, rz:90.0,  position:[0.6,-0.7,0.0], 
        color:[0.4,0.4,0.4], alpha: 0.2, mode:'e'}, 
    {mesh:"spaceship",   shader:"phong",   
        scale:0.1, rx:90.0, ry:0.0, rz:0.0,  position:[-0.5,-0.9,0.2], 
        color:[0.1,0.2,0.9], alpha: 0.9, mode:'f'},
    {mesh:"spaceship",   shader:"wire",   
        scale:0.1, rx:90.0, ry:0.0, rz:0.0,  position:[-0.5,-0.9,0.2], 
        color:[0.4,0.4,0.4], alpha: 0.04, mode:'e'},
]


// ========================================================
function drawScene()
{
	gl.clear(gl.COLOR_BUFFER_BIT);
    for(v in scene) {
        if(meshesList[scene[v].idMesh].mesh==null) continue;
        if(shadersList[scene[v].idShader].shader==null) continue;
        if(v == 1 || v==2) mat4.rotate(scene[v].rotation,0.01,[0,0,1]);
        
        shadersList[scene[v].idShader].draw(meshesList[scene[v].idMesh],scene[v]);
    }
}



// ========================================================
function printSceneData()
{
    console.log("<SCENE> :");
    for(v in scene) {
        console.log("     ("+scene[v].idMesh+") ",scene[v].mesh,"\t<=>\t ("+scene[v].idShader+") ",scene[v].shader);
    }
}

// ========================================================
function createScene()
{
   createShadersList();
   createMeshesList();

   for(v in scene) {
      scene[v].idMesh = getMeshId(scene[v].mesh);
      scene[v].idShader = getShaderId(scene[v].shader);

      Rot = mat4.create();
      mat4.identity(Rot);
      mat4.rotate(Rot, scene[v].ry*Math.PI/180.0, [1, 0, 0]);
      mat4.rotate(Rot, scene[v].rx*Math.PI/180.0, [1, 0, 0]);
      mat4.rotate(Rot, scene[v].rz*Math.PI/180.0, [0, 0, 1]);
      scene[v].rotation = Rot;
   }
}
