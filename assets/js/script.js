/* =====================
	スクロール演出
===================== */
window.addEventListener('scroll', () => {
	document.querySelectorAll('.fade').forEach(el => {
		const rect = el.getBoundingClientRect();

		if (rect.top < window.innerHeight * 0.8) {
			el.classList.add('active');
		}
	});
});

/* =====================
	ハンバーガーメニュー
===================== */
const hamburger = document.querySelector('#js-hamburger');
const nav = document.querySelector('#js-nav');

hamburger.addEventListener('click', () => {
	nav.classList.toggle('open');
	hamburger.classList.toggle('active');
});

document.querySelectorAll('.nav a').forEach(link => {
	link.addEventListener('click', () => {
		nav.classList.remove('open');
		hamburger.classList.remove('active');
	});
});

/* =====================
	スライダー
===================== */

const slides = document.querySelectorAll('.slider li');

let current = 0;

function showSlide(index) {
	slides.forEach(slide => {
		slide.classList.remove('active');
	});

	slides[index].classList.add('active');
}

setInterval(() => {
	current++;

	if (current >= slides.length) {
		current = 0;
	}

	showSlide(current);
}, 5000);


/* =====================
	モーダル
===================== */
const modal = document.querySelector('#js-modal');

const modalImage = document.querySelector('#modal-image');
const modalTitle = document.querySelector('#modal-title');
const modalText = document.querySelector('#modal-text');

document.querySelectorAll('.open-modal').forEach(item => {
	item.addEventListener('click', function () {
		modalImage.src = this.querySelector('img').src;
		modalTitle.textContent = this.querySelector('h2').textContent;
		modalText.textContent = this.querySelector('p').textContent;

		modal.classList.add('show');
	});
});

document.querySelector('#js-close').addEventListener('click', () => {
	modal.classList.remove('show');
});


/* =====================
	タブ切り替え
===================== */
document.querySelectorAll('.tab-btn').forEach(btn => {
	btn.addEventListener('click', function () {

		const target = this.dataset.target;

		document.querySelectorAll('.tab-btn')
			.forEach(b => b.classList.remove('active'));

		this.classList.add('active');

		document.querySelectorAll('.tab-content')
			.forEach(c => c.classList.remove('active'));

		document.getElementById(target).classList.add('active');
	});
});


/* =====================
	フィルター
===================== */
document.querySelectorAll('.filter-btn').forEach(btn => {
	btn.addEventListener('click', function () {

		const filter = this.dataset.filter;

		document.querySelectorAll('.item').forEach(item => {
			item.style.display =
				filter === 'all' || item.dataset.category === filter
					? 'block'
					: 'none';
		});

	});
});


/* =====================
	アコーディオン
===================== */
document.querySelectorAll('.accordion dt').forEach(dt => {
	dt.addEventListener('click', function () {
		this.classList.toggle('active');
		this.nextElementSibling.classList.toggle('open');
	});
});


/* =====================
	トップへ戻るボタン
===================== */

const pageTop = document.querySelector('#js-top');

pageTop.addEventListener('click', () => {
	window.scrollTo({
		top: 0,
		behavior: 'smooth'
	});
});


/* =====================
	フォームのバリデーション
===================== */
const form = document.querySelector('#contactForm');

const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* =====================
	氏名
===================== */
function validateName() {
	nameInput.classList.remove('error');
	nameInput.nextElementSibling.textContent = '';

	if (nameInput.value.trim() === '') {

		nameInput.classList.add('error');
		nameInput.nextElementSibling.textContent =
			'名前を入力してください。';

		return false;
	}

	return true;
}

/* =====================
	メールアドレス
===================== */
function validateEmail() {
	emailInput.classList.remove('error');
	emailInput.nextElementSibling.textContent = '';

	if (emailInput.value.trim() === '') {

		emailInput.classList.add('error');
		emailInput.nextElementSibling.textContent =
			'メールアドレスを入力してください。';

		return false;
	}

	if (!emailPattern.test(emailInput.value.trim())) {

		emailInput.classList.add('error');
		emailInput.nextElementSibling.textContent =
			'メールアドレスの形式が正しくありません。';

		return false;
	}

	return true;
}

/* =====================
	お問合せ内容
===================== */
function validateMessage() {
	messageInput.classList.remove('error');
	messageInput.nextElementSibling.textContent = '';

	if (messageInput.value.trim() === '') {

		messageInput.classList.add('error');
		messageInput.nextElementSibling.textContent =
			'お問い合わせ内容を入力してください。';

		return false;
	}

	if (messageInput.value.trim().length < 10) {

		messageInput.classList.add('error');
		messageInput.nextElementSibling.textContent =
			'10文字以上入力してください。';

		return false;
	}

	return true;
}

/* =====================
	Blur
===================== */
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
messageInput.addEventListener('blur', validateMessage);

/* =====================
	Submit
===================== */
form.addEventListener('submit', function (e) {
	e.preventDefault();

	const isValid =
		validateName() &&
		validateEmail() &&
		validateMessage();

	if (isValid) {

		alert('送信しました！');

		form.reset();
	}
});