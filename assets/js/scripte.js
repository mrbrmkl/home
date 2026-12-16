// short scripts

// popover 
var img = '<img width="85" src="assets/images/GIFs/me221.jpg" />';  
$(document).ready(function () {
	$("#pic").popover({ container: 'body', placement:'right', delay: { show: 100, hide: 50 }, content: img, html:true  });  
});