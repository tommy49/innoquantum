/*
	Verti by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

jQuery(function($) {

	var	$window = $(window),
		$body = $('body');

	// Breakpoints.
		breakpoints({
			xlarge:  [ '1281px',  '1680px' ],
			large:   [ '981px',   '1280px' ],
			medium:  [ '737px',   '980px'  ],
			small:   [ null,      '736px'  ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Dropdowns.
		$('#nav > ul').dropotron({
			mode: 'fade',
			noOpenerFade: true,
			speed: 300
		});

	// Nav.

		// Toggle.
			$(
				'<div id="navToggle">' +
					'<a href="#navPanel" class="toggle"></a>' +
				'</div>'
			)
				.appendTo($body);

		// Panel.
			$(
				'<div id="navPanel">' +
					'<nav>' +
						$('#nav').navList() +
					'</nav>' +
				'</div>'
			)
				.appendTo($body)
				.panel({
					delay: 500,
					hideOnClick: true,
					hideOnSwipe: true,
					resetScroll: true,
					resetForms: true,
					side: 'left',
					target: $body,
					visibleClass: 'navPanel-visible'
				});

	// Modal Functions
	window.openModal = function() {
		$('#partnerModal').fadeIn(300);
		$('body').css('overflow', 'hidden'); // Prevent scrolling
	};

	window.closeModal = function() {
		$('#partnerModal').fadeOut(300);
		$('body').css('overflow', 'auto'); // Restore scrolling
	};

	// Close modal when clicking outside of it
	$(window).on('click', function(event) {
		var modal = document.getElementById('partnerModal');
		if (event.target == modal) {
			closeModal();
		}
	});

	// Handle form submission
	$('#partnerForm').on('submit', function(e) {
		e.preventDefault();

		// Get form data
		var company = $('#company').val();
		var name = $('#name').val();
		var contact = $('#contact').val();
		var email = $('#email').val();
		var message = $('#message').val();

		// Validation
		if (!name || !contact || !email || !message) {
			alert('모든 필수 항목을 입력해 주세요.');
			return;
		}

		if (!$('#privacy').is(':checked')) {
			alert('개인정보 수집 및 이용에 동의해 주세요.');
			return;
		}

		// Construct email content
	//	var recipient = 'cooltommy49@hotmail.com';
		var subject = '[구매/파트너 제휴 문의] ' + company + ' / ' + name;
		var body =
			'기업/단체명: ' + company + '\n' +
			'성함 (담당자명): ' + name + '\n' +
			'연락처: ' + contact + '\n' +
			'이메일: ' + email + '\n\n' +
			'문의내용:\n' + message
		;

		var templateParams = {
			title: subject,
			name: '이노퀀텀',
			message: body
		};

		emailjs.send('service_c3d4l6s', 'template_w38rau6', templateParams).then(
			(response) => {
				console.log('SUCCESS!', response.status, response.text);
				alert('구매/파트너 제휴 문의가 성공적으로 등록되었습니다.');

			},
			(error) => {
				console.log('FAILED...', error);
				alert('구매/파트너 제휴 문의에 문제가 발생했습니다.');
			},
		);

		closeModal();
		this.reset();
	});

	emailjs.init({
		publicKey: "c0AlxYt927Q9usE_3",
	});

});
