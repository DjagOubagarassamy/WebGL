
// =====================================================
// SHADERS LIST, read and compile shaders
// =====================================================


var shadersList = [];

function createShadersList() {
    addShader("wire");
    addShader("lambert");
    addShader("phong");
    addShader("grided");
    loadshadersList();
}

// =========================================================
// CLASS FOR ONE SHADER
// =========================================================

class shader {

	// --------------------------------------------
    constructor(shName) {
        this.shName = shName;
        this.ready=false;
        this.step=-1;
        this.shader=null;
    }

	// --------------------------------------------
    load() {
        loadShaderText(this,'.vs');
        loadShaderText(this,'.fs');
    }


	// --------------------------------------------
    compileShaders()
    {
        this.vshader = gl.createShader(gl.VERTEX_SHADER);
        gl.shaderSource(this.vshader, this.vsTxt);
        gl.compileShader(this.vshader);
        if (!gl.getShaderParameter(this.vshader, gl.COMPILE_STATUS)) {
            console.log("Vertex Shader FAILED... "+this.shaderName+".vs");
            console.log(gl.getShaderInfoLog(this.vshader));
        }

        this.fshader = gl.createShader(gl.FRAGMENT_SHADER);
        gl.shaderSource(this.fshader, this.fsTxt);
        gl.compileShader(this.fshader);
        if (!gl.getShaderParameter(this.fshader, gl.COMPILE_STATUS)) {
            console.log("Fragment Shader FAILED... "+this.shaderName+".fs");
            console.log(gl.getShaderInfoLog(this.fshader));
        }

        this.shader = gl.createProgram();
        gl.attachShader(this.shader, this.vshader);
        gl.attachShader(this.shader, this.fshader);
        gl.linkProgram(this.shader);
        if (!gl.getProgramParameter(this.shader, gl.LINK_STATUS)) {
            console.log("Could not initialise shaders");
            console.log(gl.getShaderInfoLog(this.shader));
        }
        this.ready=true;
    }

	// --------------------------------------------
	draw(obj,attribs) {
		gl.useProgram(this.shader);
		
		this.shader.vAttrib = gl.getAttribLocation(this.shader, "aVertexPosition");
		gl.enableVertexAttribArray(this.shader.vAttrib);
		gl.bindBuffer(gl.ARRAY_BUFFER, obj.mesh.vertexBuffer);
		gl.vertexAttribPointer(this.shader.vAttrib, obj.mesh.vertexBuffer.itemSize, gl.FLOAT, false, 0, 0);

		this.shader.nAttrib = gl.getAttribLocation(this.shader, "aVertexNormal");
		gl.enableVertexAttribArray(this.shader.nAttrib);
		gl.bindBuffer(gl.ARRAY_BUFFER, obj.mesh.normalBuffer);
		gl.vertexAttribPointer(this.shader.nAttrib, obj.mesh.vertexBuffer.itemSize, gl.FLOAT, false, 0, 0);

		this.shader.tObjVectorUniform = gl.getUniformLocation(this.shader, "uObjTVector");
		this.shader.rObjMatrixUniform = gl.getUniformLocation(this.shader, "uObjRMatrix");
		this.shader.cVectorUniform = gl.getUniformLocation(this.shader, "uCVector");
		this.shader.tVectorUniform = gl.getUniformLocation(this.shader, "uTVector");
		this.shader.rMatrixUniform = gl.getUniformLocation(this.shader, "uRMatrix");
		this.shader.pMatrixUniform = gl.getUniformLocation(this.shader, "uPMatrix");
		this.shader.objScale = gl.getUniformLocation(this.shader, "uScale");
		this.shader.objColor = gl.getUniformLocation(this.shader, "uColor");
		this.shader.objAlpha = gl.getUniformLocation(this.shader, "uAlpha");
        
		gl.uniform3fv(this.shader.tObjVectorUniform, attribs.position);
		gl.uniformMatrix4fv(this.shader.rObjMatrixUniform, false, attribs.rotation);
		gl.uniform3fv(this.shader.cVectorUniform, sceneCENTER);
		gl.uniform3fv(this.shader.tVectorUniform, distCENTER);
		gl.uniformMatrix4fv(this.shader.rMatrixUniform, false, rotMatrix);
        gl.uniformMatrix4fv(this.shader.pMatrixUniform, false, projMatrix);
		gl.uniform1f(this.shader.objScale, attribs.scale);
		gl.uniform3fv(this.shader.objColor, attribs.color);
		gl.uniform1f(this.shader.objAlpha, attribs.alpha);
        
        if(attribs.mode == 'f') {
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, obj.mesh.indexBuffer);
            gl.drawElements(gl.TRIANGLES, obj.mesh.indexBuffer.numItems, gl.UNSIGNED_SHORT, 0);
        } else if(attribs.mode == 'e') {
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, obj.mesh.edgeIndexBuffer);
            gl.drawElements(gl.LINES, obj.mesh.edgeIndexBuffer.numItems, gl.UNSIGNED_SHORT, 0);
        }
	}
}





// =========================================================
// UTILITIES FOR LIST AND FILE READING
// =========================================================


// =====================================================
function addShader(shaderFName) {
    shadersList.push(new shader(shaderFName));
}


// =====================================================
function loadshadersList()
{
    for(i=0; i<shadersList.length; i++) {
        shadersList[i].load();
    }
}

// =====================================================
function logshadersList()
{
    console.log("Shaders :")
    for(i=0; i<shadersList.length; i++) {
        console.log("    "+shadersList[i].shName);
    }
}

// =====================================================
function getShaderId(shName) {
    //console.log("Attaching shader "+shName);
    var idShader = 0;
	for(i=0; i<shadersList.length; i++) {
		if(shadersList[i].shName==shName) {
            idShader = i;
			break;
		}
    }
    return idShader;
}

//======================================================
function loadShaderText(shader,ext) {
    var xhttp = new XMLHttpRequest();
    var fname = 'shaders/'+shader.shName+ext;

    xhttp.onreadystatechange = function() {
        if (xhttp.readyState == 4 && xhttp.status == 200) {
            if(ext=='.vs') { shader.vsTxt = xhttp.responseText; shader.step ++; }
            if(ext=='.fs') { shader.fsTxt = xhttp.responseText; shader.step ++; }
            if(shader.step==2) {
                shader.step ++;
                shader.compileShaders();
                shader.step ++;
            }
        }
    }
    
    shader.step = 0;
    xhttp.open("GET", fname, true);
    xhttp.send();
}

