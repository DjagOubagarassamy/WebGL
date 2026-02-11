
precision mediump float;

varying vec4 P3D;
varying vec3 N;

uniform vec3 uColor;
uniform float uAlpha;



// ==============================================
void main(void)
{
	gl_FragColor = vec4(uColor,1.0);
}




