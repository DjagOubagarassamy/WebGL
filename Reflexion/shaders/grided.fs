
precision mediump float;

varying vec3 P3Dinit;
varying vec4 P3D;
varying vec3 N;

uniform vec3 uColor;
uniform float uAlpha;


// ==============================================
void main(void)
{
	float dmax = -0.05*min(P3D.z,-1.0);
	vec3  PP = (P3Dinit - vec3(0.05,0.05,0.05))*50.0;

	float dx = abs(PP.x-floor(PP.x+0.5));
	float dy = abs(PP.y-floor(PP.y+0.5));
	float dz = abs(PP.z-floor(PP.z+0.5));

	vec3 col = uColor;
	if(dx<dmax) col += vec3(0.8*(dmax-dx)/dmax);
	else if(dy<dmax) col += vec3(0.8*(dmax-dy)/dmax);
	else if(dz<dmax) col += vec3(0.8*(dmax-dz)/dmax);

	gl_FragColor = vec4(col,uAlpha);
}




