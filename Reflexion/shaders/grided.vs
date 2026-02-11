attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;

uniform vec3 uObjTVector;
uniform mat4 uObjRMatrix;

uniform vec3 uCVector;
uniform vec3 uTVector;
uniform mat4 uRMatrix;
uniform mat4 uPMatrix;

uniform float uScale;

varying vec3 P3Dinit;
varying vec4 P3D;
varying vec3 N;

void main(void) {
	P3Dinit = aVertexPosition*uScale;
	vec4 pos = uObjRMatrix * vec4(P3Dinit,1.0) + vec4(uObjTVector,0.0);
	P3D = uRMatrix * (pos+vec4(uCVector,0.0)) + vec4(uTVector,0.0);
	N = vec3(uRMatrix * uObjRMatrix * vec4(aVertexNormal,1.0));
	gl_Position = uPMatrix * P3D;
}
