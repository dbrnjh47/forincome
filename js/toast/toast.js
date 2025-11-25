(function($) {
    colorStatus = {
        "success": '#23D32B',
        "info": '#46c35f',
        "warning": '#57c7d4',
        "error": '#D32323',
    };

    toast = function(status, text)
    {
        'use strict';
        resetToastPosition();
        $.toast({
          heading: text,
          text: text,
          showHideTransition: 'slide',
          icon: status,
          loaderBg: colorStatus[status],
          position: 'top-right'
        })
    };

    resetToastPosition = function() {
      $('.jq-toast-wrap').removeClass('bottom-left bottom-right top-left top-right mid-center'); // to remove previous position class
      $(".jq-toast-wrap").css({
        "top": "",
        "left": "",
        "bottom": "",
        "right": ""
      }); //to remove previous position style
    }
  })(jQuery);