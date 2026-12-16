<!-- fading body -->

$j(document).ready(function(){
$j('#bodyContent').fadeIn( 3000 );
});

<!-- Blinking text with jQuery -->

$j(document).ready(function(){
$j('.signal').each(function() {
var elem = $j(this);
setInterval(function() {
	$j('.signal').fadeTo("900", 0.1);
	$j('.signal').fadeTo("1100", 1.0);
}, 2000);
});
});