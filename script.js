// Pracon — Odia Unicode Converter
//
// NOTE ON THE CONVERSION BACKEND:
// The actual character-by-character mapping from a legacy font (Akruti,
// Sreelipi, GIST, Apranta, Sambad) to Unicode is not something that lives
// in this front-end file — in the original site it was done by a private
// server-side endpoint the original author controls. That mapping logic
// is not available to copy, so it isn't included here.
//
// This file is wired to call YOUR OWN backend at CONFIG.conversionApiUrl.
// Point it at an endpoint that accepts { input_text, type } and returns
// the converted Unicode string, and the rest of the page will work as-is.
// Until you set that, the buttons will show a friendly explanation instead
// of silently failing or quietly reusing someone else's private service.

var CONFIG = {
	// Fill this in with your own conversion API endpoint, e.g.:
	// conversionApiUrl: 'https://api.yoursite.com/convert'
	conversionApiUrl: ''
};

$( document ).ready(function() {
	$(".converter-button").on("click", function(event){

		if ($('#input_text').val() == "") {
			swal("Oops... nothing to convert!", "Paste your text in the left side box first.", "error");
			return false;
		}

		if (!CONFIG.conversionApiUrl) {
			swal("Backend not configured", "This front-end is ready, but no conversion API endpoint has been set yet. Add your endpoint to CONFIG.conversionApiUrl in script.js.", "warning");
			return false;
		}

		var text = $("#input_text").val();
		var type = $(this).attr('id');

		$('.clear-text').show();

		$.ajax({
			url: CONFIG.conversionApiUrl,
			type: "POST",
			data: { input_text: text, type: type }
		}).done(function(data) {
			$("#unicode_text").val(data.replace(/\\n/g, "\n"));
		}).fail(function() {
			swal("Couldn't reach the converter", "The conversion service didn't respond. Please try again in a moment.", "error");
		});
	} );

	$('#unicode_text_button').click(function(){
		if ($('#unicode_text').val() == "") {
			swal("Oops... there is nothing to copy!", "Please convert some text first, or paste some directly into the right box.", "error");
		} else {
			$('#unicode_text').select();
			document.execCommand('copy');

			$('#unicode_text_button').text('Copied');
			$('#unicode_text_button').removeClass('btn-brand');
			$('#unicode_text_button').addClass('btn-success');
			setTimeout(function(){
				$('#unicode_text_button').text('Click to select all and copy');
				$('#unicode_text_button').removeClass('btn-success');
				$('#unicode_text_button').addClass('btn-brand');
			}, 500);
		}
	});

	$('.clear-text').hide();
	$( "#input_text" ).focus();
	$('.clear-text').click(function(){
		$('textarea').val('');
		$( "#input_text" ).focus();
		$('.clear-text').hide();
	});

	// Odia keyboard / transliteration input method on the Unicode box
	$( '#unicode_text' ).ime();
});

if (location.protocol !== "https:" && location.hostname !== "localhost") {
	location.protocol = "https:";
}
