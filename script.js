// ── SHARED JAVASCRIPT ──

$(document).ready(function () {

  // Page Loader
  setTimeout(function () {
    $('.page-loader').addClass('hide');
    setTimeout(function () { $('.page-loader').remove(); }, 500);
  }, 1000);

  // Scroll Reveal
  function revealOnScroll() {
    $('.reveal').each(function () {
      var top = $(this).offset().top;
      var windowBottom = $(window).scrollTop() + $(window).height();
      if (top < windowBottom - 60) {
        $(this).addClass('visible');
      }
    });
  }
  revealOnScroll();
  $(window).on('scroll', revealOnScroll);

  // Back To Top
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 300) {
      $('#backToTop').addClass('visible');
    } else {
      $('#backToTop').removeClass('visible');
    }
  });

  $('#backToTop').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  // Wishlist Toggle
  $(document).on('click', '.product-wishlist', function (e) {
    e.stopPropagation();
    $(this).toggleClass('active');
    var icon = $(this).find('i');
    if ($(this).hasClass('active')) {
      icon.removeClass('far').addClass('fas');
      showToast('fas fa-heart', 'Added to wishlist!');
    } else {
      icon.removeClass('fas').addClass('far');
      showToast('far fa-heart', 'Removed from wishlist');
    }
  });

  // Add to Cart
  $(document).on('click', '.btn-add-cart', function (e) {
    e.stopPropagation();
    var count = parseInt($('.cart-badge').text()) || 0;
    count++;
    $('.cart-badge').text(count);
    $(this).text('Added!').addClass('btn-gold').removeClass('btn-outline-gold');
    var btn = $(this);
    setTimeout(function () {
      btn.text('Add to Cart').removeClass('btn-gold').addClass('btn-outline-gold');
    }, 2000);
    showToast('fas fa-shopping-bag', 'Item added to cart!');
    saveCart(count);
  });

  // Load cart count from localStorage
  var savedCart = localStorage.getItem('cartCount') || 0;
  if (savedCart > 0) $('.cart-badge').text(savedCart);

  function saveCart(count) {
    localStorage.setItem('cartCount', count);
  }

  // Toast Notification
  window.showToast = function (icon, message) {
    var toast = $('<div class="custom-toast"><i class="' + icon + '"></i><span>' + message + '</span></div>');
    $('.toast-container').append(toast);
    setTimeout(function () {
      toast.fadeOut(400, function () { $(this).remove(); });
    }, 3000);
  };

  // Navbar active link
  var currentPage = window.location.pathname.split('/').pop();
  $('.nav-link').each(function () {
    var href = $(this).attr('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      $(this).addClass('active');
    }
  });

  // Search Toggle
  $('#searchToggle').on('click', function () {
    $('#searchBox').slideToggle(300);
    $('#searchInput').focus();
  });

  // Close search on escape
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') { $('#searchBox').slideUp(300); }
  });

});


// Signup JS

  /* ── STEP NAVIGATION ── */
  function goToStep(n) {
    $('#step1, #step2, #step3').hide();
    $('#step' + n).fadeIn(300);

    // Dots
    for (var i = 1; i <= 3; i++) {
      var dot = $('#dot' + i);
      dot.removeClass('active done');
      $('#lbl' + i).removeClass('active');
      if (i < n)       { dot.addClass('done').html('<i class="fas fa-check" style="font-size:0.65rem;"></i>'); }
      else if (i === n) { dot.addClass('active').text(i); $('#lbl' + i).addClass('active'); }
      else              { dot.text(i); }
    }
    // Lines
    $('#line1').toggleClass('done', n > 1);
    $('#line2').toggleClass('done', n > 2);
  }

  /* ── TOGGLE PASSWORD ── */
  $('#togglePass').on('click', function () {
    var inp = $('#password');
    var isText = inp.attr('type') === 'text';
    inp.attr('type', isText ? 'password' : 'text');
    $(this).toggleClass('fa-eye fa-eye-slash');
  });
  $('#toggleConfirm').on('click', function () {
    var inp = $('#confirmPass');
    var isText = inp.attr('type') === 'text';
    inp.attr('type', isText ? 'password' : 'text');
    $(this).toggleClass('fa-eye fa-eye-slash');
  });

  /* ── PASSWORD STRENGTH ── */
  var colors = ['#e74c3c','#e67e22','#f1c40f','#2ecc71'];
  var labels = ['Weak','Fair','Good','Strong'];

  $('#password').on('input', function () {
    var val = $(this).val();
    var score = 0;
    if (val.length >= 8)              { score++; setReq('req-length', true);  } else { setReq('req-length', false); }
    if (/[A-Z]/.test(val))            { score++; setReq('req-upper', true);   } else { setReq('req-upper', false); }
    if (/[0-9]/.test(val))            { score++; setReq('req-number', true);  } else { setReq('req-number', false); }
    if (/[^A-Za-z0-9]/.test(val))     { score++; setReq('req-special', true); } else { setReq('req-special', false); }

    for (var i = 1; i <= 4; i++) {
      $('#seg' + i).css('background', i <= score ? colors[score - 1] : 'var(--border)');
    }
    if (val.length === 0) {
      $('.strength-seg').css('background','var(--border)');
      $('#strengthLabel').text('Enter a password').css('color','var(--text-muted)');
    } else {
      $('#strengthLabel').text(labels[score - 1] || 'Weak').css('color', colors[score - 1] || colors[0]);
    }

    checkConfirm();
  });

  function setReq(id, ok) {
    var el = $('#' + id);
    el.find('i').removeClass('fa-times-circle fa-check-circle')
      .addClass(ok ? 'fa-check-circle' : 'fa-times-circle')
      .css('color', ok ? '#2ecc71' : 'var(--border)');
    el.find('span').css('color', ok ? 'var(--text)' : 'var(--text-muted)');
  }

  function checkConfirm() {
    var p1 = $('#password').val();
    var p2 = $('#confirmPass').val();
    if (!p2) return;
    var match = p1 === p2;
    $('#confirmPass').toggleClass('success', match).toggleClass('error', !match);
    $('#confirmSuccess').toggle(match);
    $('#confirmError').toggle(!match);
  }
  $('#confirmPass').on('input', checkConfirm);

  /* ── STEP 1 VALIDATION & NEXT ── */
  $('#step1Btn').on('click', function () {
    var fn   = $('#firstName').val().trim();
    var ln   = $('#lastName').val().trim();
    var email = $('#email').val().trim();
    var emailOk = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    $('#firstName').toggleClass('error', !fn).toggleClass('success', !!fn);
    $('#lastName').toggleClass('error', !ln).toggleClass('success', !!ln);
    $('#email').toggleClass('error', !emailOk).toggleClass('success', emailOk);
    $('#firstNameError').toggle(!fn);
    $('#lastNameError').toggle(!ln);
    $('#emailError').toggle(!emailOk);

    if (!fn || !ln || !emailOk) {
      showToast('fas fa-exclamation-circle', 'Please complete all required fields.');
      return;
    }
    goToStep(2);
  });

  /* ── STEP 2 VALIDATION & NEXT ── */
  $('#step2Btn').on('click', function () {
    var pass    = $('#password').val();
    var confirm = $('#confirmPass').val();
    var passOk  = pass.length >= 8;
    var matchOk = pass === confirm && confirm.length > 0;

    $('#password').toggleClass('error', !passOk);
    $('#passError').toggle(!passOk);
    if (!matchOk && confirm.length > 0) {
      $('#confirmPass').addClass('error').removeClass('success');
      $('#confirmError').show();
      $('#confirmSuccess').hide();
    }
    if (!passOk || !matchOk) {
      showToast('fas fa-exclamation-circle', 'Check your password.');
      return;
    }

    /* Populate summary */
    var fn = $('#firstName').val().trim();
    var ln = $('#lastName').val().trim();
    var em = $('#email').val().trim();
    var ph = $('#phone').val().trim();
    $('#summaryName').text(fn + ' ' + ln);
    $('#summaryEmail').text(em);
    $('#summaryPhone').text(ph || 'Not provided');
    goToStep(3);
  });

  /* ── BACK BUTTONS ── */
  $('#backStep1Btn').on('click', function () { goToStep(1); });
  $('#backStep2Btn').on('click', function () { goToStep(2); });

  /* ── STEP 3: FINAL SUBMIT ── */
  $('#step3Btn').on('click', function () {
    if (!$('#termsCheck').is(':checked')) {
      $('#termsError').show();
      showToast('fas fa-exclamation-circle', 'Please agree to the Terms of Service.');
      return;
    }
    $('#termsError').hide();

    var btn = $(this);
    btn.addClass('loading').prop('disabled', true);

    setTimeout(function () {
      btn.removeClass('loading').prop('disabled', false);
      var name = $('#firstName').val().trim();
      $('#welcomeMsg').text('Welcome to LUXE, ' + name + '!');
      $('#signupFormState').fadeOut(400, function () {
        $('#signupSuccess').fadeIn(400);
      });
      setTimeout(function () { window.location.href = 'index.html'; }, 2800);
    }, 2200);
  });

  /* ── Social buttons ── */
  $('.social-btn').on('click', function () {
    var name = $(this).text().trim();
    showToast('fas fa-info-circle', name + ' sign-up coming soon!');
  });