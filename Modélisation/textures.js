// =====================================================
// PLAN 3D, Support géométrique
// =====================================================

shaders['textures'] = {
	vert:`
		//================================================================
		attribute vec2 aVpos;
	
		uniform mat4 uPMatrix;
		uniform mat4 uMVMatrix;
	
		varying vec2 pos;
	
		void main(void) {
			pos=aVpos;
			gl_Position = uPMatrix * uMVMatrix * vec4(aVpos*1.9-0.95, 0.0, 1.0);
		}
		//================================================================`
	,
	
	frag:`
		//================================================================
		precision mediump float;
		varying vec2 pos;
		
		vec3 interpolate(float v, vec3 colA, vec3 colB)
		{
			return colA * (1.00 - v) + colB * v;
		}
		vec3 interpolateBis(float v, float a, float b, vec3 colA, vec3 colB)
		{
			float alpha = (v - a) / (b - a);
			return colA * (1.0 - alpha) + colB * alpha;
		}

		vec3 interpolate2Bis(float v, float a, float b, vec3 colA, vec3 colB,  vec3 colC)
		{
			float alpha = (v - a) / (b - a);
			return colA * (1.0 - alpha) + colB * alpha;
		}

		uniform sampler2D uSampler;
		uniform float uTransp;
		uniform float uHotpoint;
		uniform float uThresL;
		uniform float uThresH;
		uniform bool uHotpoint_magenta;
		uniform bool uHotpoint_green;
		uniform bool uHotpoint_yellow;
	
		void main(void)
		{
			vec3 melange;
			vec4 col = texture2D(uSampler, pos);
			float density = (col.r + col.g + col.b) / 3.0;
			vec3 bleu = vec3(0.0, 0.0, 1.0);
			vec3 jaune = vec3(1.0, 1.0, 0.0);
			vec3 rouge = vec3(1.0, 0.0, 0.0);
			vec3 col1;
			vec3 col2;
			if (uHotpoint_magenta) {
				col1 = vec3(1.0, 0.0, 1.0);
			} else if (uHotpoint_green) {
				col1 = vec3(0.0, 1.0, 0.0);
			} else if (uHotpoint_yellow) {
				col1 = vec3(1.0, 1.0, 0.0);
			} 
			float seuil_bas = uThresL;
			float seuil_haut = uThresH;
			if(density < uHotpoint)
			{
				melange = interpolateBis(density, 0.0, uHotpoint, bleu, col1);
			} 
			else
			{
				melange = interpolateBis(density, uHotpoint, 1.0, col1, rouge);
			}
			float alpha = density * uTransp;
			gl_FragColor = vec4(melange, alpha);

		}
		//================================================================`
	};
	
	
	var series={
	   1	: {nbimg:186},
	   2	: {nbimg:210},
	   3	: {nbimg:120},
	   4	: {nbimg:403},
	   5	: {nbimg:90},
	   6	: {nbimg:440},
	}
	
	
	class textures {
	
		// --------------------------------------------
		constructor() {
			this.ready = false;
			this.shaderParams = {};
			this.shader=null;
			this.vsTxt = shaders['textures'].vert;
			this.fsTxt = shaders['textures'].frag;
	
			this.serie=gui.serie.value
	
			compileShaders(this);
	
			this.temporize = 0;
			this.texture = [];
			for(let i=0; i<series[this.serie].nbimg; i++) {
				let imgName = 'serie'+(''+gui.serie.value).padStart(2,'0')+'/img'+(''+i).padStart(3,'0')+'.jpg';
				this.texture.push(initTexture(imgName));
			}
	
			this.initAll();
		}
	
		// --------------------------------------------
		initAll() {
			var vertices = [0,0,  1,0,  1,1,  0,1];
			gl.useProgram(this.shader);
			this.vBuffer = gl.createBuffer();
			gl.bindBuffer(gl.ARRAY_BUFFER, this.vBuffer);
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
	
			this.shaderParams.vAttrib = gl.getAttribLocation(this.shader, "aVpos");
			this.shaderParams.pMatrixUniform = gl.getUniformLocation(this.shader, "uPMatrix");
			this.shaderParams.mvMatrixUniform = gl.getUniformLocation(this.shader, "uMVMatrix");
			this.shaderParams.uTransp = gl.getUniformLocation(this.shader, "uTransp");
			this.shaderParams.uHpoint = gl.getUniformLocation(this.shader, "uHotpoint");
			this.shaderParams.uThresL = gl.getUniformLocation(this.shader, "uThresL");
			this.shaderParams.uThresH = gl.getUniformLocation(this.shader, "uThresH");
			this.shaderParams.uHotpoint_magenta = gl.getUniformLocation(this.shader, "uHotpoint_magenta");
			this.shaderParams.uHotpoint_green = gl.getUniformLocation(this.shader, "uHotpoint_green");
			this.shaderParams.uHotpoint_yellow = gl.getUniformLocation(this.shader, "uHotpoint_yellow");
	
			this.vBuffer.itemSize = 2;
			this.vBuffer.numItems = 4;
		   this.ready=true;
		}
	
		// --------------------------------------------
		setShadersParams(numImg) {
	
			mat4.perspective(45, gl.width / gl.height, 0.1, 100.0, pMatrix);
			mat4.identity(mvMatrix);
			mat4.translate(mvMatrix, [trX, trY, renderData.dist]);
			mat4.multiply(mvMatrix, rotMatrix);
			
			// Position en Z selon le numéro de l'image (Q4 Feuille 3)
			mat4.translate(mvMatrix, [0.0, 0.0, gui.spacing.value * numImg]);
	
			gl.bindBuffer(gl.ARRAY_BUFFER, this.vBuffer);
	
			gl.vertexAttribPointer(this.shaderParams.vAttrib, this.vBuffer.itemSize, gl.FLOAT, false, 0, 0);
			gl.enableVertexAttribArray(this.shaderParams.vAttrib);
	
			gl.uniformMatrix4fv(this.shaderParams.pMatrixUniform, false, pMatrix);
			gl.uniformMatrix4fv(this.shaderParams.mvMatrixUniform, false, mvMatrix);
	
			gl.uniform1f(this.shaderParams.uTransp, gui.transp.value);
			gl.uniform1f(this.shaderParams.uHpoint, gui.hotpoint.value);
			gl.uniform1f(this.shaderParams.uThresL, gui.thresL.value);
			gl.uniform1f(this.shaderParams.uThresH, gui.thresH.value);
			gl.uniform1i(this.shaderParams.uHotpoint_magenta, gui.hotpoint_magenta.value);
			gl.uniform1i(this.shaderParams.uHotpoint_green, gui.hotpoint_green.value);
			gl.uniform1i(this.shaderParams.uHotpoint_yellow, gui.hotpoint_yellow.value);
	
			this.shaderParams.samplerUniform = gl.getUniformLocation(this.shader, "uSampler");
			gl.bindTexture(gl.TEXTURE_2D, this.texture[numImg]);
		}
	
		// --------------------------------------------
		draw() {
			if(this.ready) {
				gl.useProgram(this.shader);
	
				var pl = Math.round(gui.plane.value * this.texture.length / 100.0);
				var nb_blocs = Math.round(series[this.serie].nbimg * gui.depth.value / 100.0);
				var nb_centre = Math.round(series[this.serie].nbimg * gui.plane.value / 100.0);

				var deb = Math.round(nb_centre - nb_blocs / 2);
				var fin = Math.round(nb_centre + nb_blocs / 2);

				if(deb < 0) deb = 0;
				if(fin > series[this.serie].nbimg) fin = series[this.serie].nbimg - 1;
	
				for(let i = deb; i < fin; i++) {
					this.setShadersParams(i);
					gl.drawArrays(gl.TRIANGLE_FAN, 0, this.vBuffer.numItems);
				}
	
				gl.disableVertexAttribArray(this.shaderParams.vAttrib);
				gl.useProgram(null);
			}
		}
	}