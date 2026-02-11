// =====================================================

var meshesList = [];

function createMeshesList() {
    addMesh("bunny");
    addMesh("mustang");
    addMesh("porsche");
    addMesh("quad");
    addMesh("sphere");
    addMesh("spaceship");
    loadMeshesList();
}



// =====================================================
// 3D MESH, read obj file
// =====================================================

class mesh {

	// --------------------------------------------
	constructor(objFname) {
		this.objName = objFname;
		this.objPath = 'meshes/'+objFname+'.obj';
		this.mesh=null;
	}

	// --------------------------------------------
	load()
	{
		loadObjFile(this);
	}

}




// =========================================================
// UTILITIES FOR LIST AND FILE READING
// =========================================================



// =====================================================
function addMesh(meshFName) {
    meshesList.push(new mesh(meshFName));
}

// =====================================================
function loadMeshesList()
{
    for(i=0; i<meshesList.length; i++) {
        meshesList[i].load();
    }
}

// =====================================================
function getMeshId(meshName) {
    var idMesh = 0;
	for(i=0; i<meshesList.length; i++) {
		if(meshesList[i].objName==meshName) {
            idMesh = i;
			break;
		}
    }
    return idMesh;
}


// =====================================================
loadObjFile = function(obj)
{
	var xhttp = new XMLHttpRequest();

	xhttp.onreadystatechange = function() {
		if (xhttp.readyState == 4 && xhttp.status == 200) {
			var tmpMesh = new OBJ.Mesh(xhttp.responseText);
			OBJ.initMeshBuffers(gl,tmpMesh);
			obj.mesh=tmpMesh;
			
			// Create index buffer for drawing edges
			var nb=0, a=0, b=0;
			hashIndLines = {};
			obj.mesh.edgesIndex = [];

			for(i=0; i<obj.mesh.indices.length; i++) {
				if( (i+1) % 3 ==0) continue; // do not link triangles
				a = obj.mesh.indices[i];
				b = obj.mesh.indices[i+1];

				if(! ([a,b] in hashIndLines)) {
					hashIndLines[[a,b]]=1;
					hashIndLines[[b,a]]=1;
					obj.mesh.edgesIndex.push(a,b);
				}
			}

			// Create vertex buffer for edges
			obj.mesh.edgeIndexBuffer = gl.createBuffer();
			gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, obj.mesh.edgeIndexBuffer);
			gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(obj.mesh.edgesIndex), gl.STATIC_DRAW);
			obj.mesh.edgeIndexBuffer.itemSize = 1;
			obj.mesh.edgeIndexBuffer.numItems = obj.mesh.edgesIndex.length;

			obj.mesh.loaded = true;
			obj.ready = true;
		}
	}

	xhttp.open("GET", obj.objPath, true);
	xhttp.send();
}



