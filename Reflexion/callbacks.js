

// =====================================================
// Mouse management
// =====================================================
var mouseDown = false;
var lastMouseX = null;
var lastMouseY = null;
var rotY = 0;
var rotX = -1;

// =====================================================
window.requestAnimFrame = (function()
{
	return window.requestAnimationFrame ||
         window.webkitRequestAnimationFrame ||
         window.mozRequestAnimationFrame ||
         window.oRequestAnimationFrame ||
         window.msRequestAnimationFrame ||
         function(  /* function FrameRequestCallback */	callback,
				  	/* DOMElement Element */ 			element)
         {
            window.setTimeout(callback, 1000/60);
         };
})();

// ==========================================
var nbTick=0;
function tick() {
	if(nbTick++<10 || true) requestAnimFrame(tick);
	drawScene();
}

// =====================================================
function degToRad(degrees) {
	return degrees * Math.PI / 180;
}


// =====================================================
function handleMouseWheel(event) {

	distCENTER[2] += event.deltaY/500.0;
	if(distCENTER[2]>0.0) distCENTER[2]=0.0;
}

// =====================================================
function handleMouseDown(event) {
	mouseDown = true;
	lastMouseX = event.clientX;
	lastMouseY = event.clientY;
}


// =====================================================
function handleMouseUp(event) {
	mouseDown = false;
}


// =====================================================
// SHIFT for getting closer to the object
// ALT for moving the rotation center vertically
// CTRL for movig the rotation center horizontally
function handleMouseMove(event) {
	
	if (!mouseDown) return;

	var newX = event.clientX;
	var newY = event.clientY;	
	var deltaX = newX - lastMouseX;
	var deltaY = newY - lastMouseY;
	
	if(event.shiftKey) {
		distCENTER[2] += deltaY/100.0;
		if(distCENTER[2]>0.0) distCENTER[2]=0.0;
	} else if(event.altKey) {
		sceneCENTER[2] -= deltaY/400;
	} else if(event.ctrlKey) {
		cosA = Math.cos(rotY);
		sinA = Math.sin(rotY);
		dx = cosA * deltaX/400.0 - sinA * deltaY/400.0;
		dy = sinA * deltaX/400.0 + cosA * deltaY/400.0;
		//console.log(cosA," ",sinA);
		sceneCENTER[0] += dx;
		sceneCENTER[1] -= dy;
 	} else {

		rotY += degToRad(deltaX / 5);
		rotX += degToRad(deltaY / 5);

		mat4.identity(rotMatrix);
		mat4.rotate(rotMatrix, rotX, [1, 0, 0]);
		mat4.rotate(rotMatrix, rotY, [0, 0, 1]);
	}
	
	lastMouseX = newX
	lastMouseY = newY;
}
