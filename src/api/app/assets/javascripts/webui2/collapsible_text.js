$(document).ready(function() {
  $('.obs-collapsible-textbox').on('click', function() {
    var selectedText = document.getSelection().toString();
    if(!selectedText) {
      $(this).find('.resume-content, .full-content').toggleClass('d-none');
      $(this).find('.show-content').toggleClass('full resume');
    }
  });
});
