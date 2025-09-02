document.addEventListener('DOMContentLoaded', function(){

	let scrollPos = 0;
	function handleScroll() {
		window.requestAnimationFrame(function() {
			var scroll = document.documentElement.scrollTop;
			var header = document.querySelector('.header');
			if(scroll > 1){
				header.classList.add('show');
			}
			else{
				header.classList.remove('show');
			}
			scrollPos = scroll;
		})
	}
	handleScroll();
	window.addEventListener('scroll', handleScroll);
	
	let headerSearch = document.querySelector('.header__search');
	let search = document.querySelector('.search');
	if(headerSearch){
		headerSearch.addEventListener("click", function () {
			search.classList.toggle('active');
		});		
	}

	let headerBurger = document.querySelector('.header__burger');
	let menu = document.querySelector('.menu');
	let menuLink = document.querySelectorAll('.menu__link');
	let body = document.body;
	
	if(headerBurger){
		headerBurger.addEventListener("click", function () {
			headerBurger.classList.toggle('active');
			menu.classList.toggle('open');
			body.classList.toggle('lock');
		});		
	}

	if(menuLink){
		menuLink.forEach(function(menuLink) {
			menuLink.addEventListener('click', function() {
				if(menuLink.classList.contains('with-sublist')) return;
				headerBurger.classList.remove('active');
				menu.classList.remove('open');
				body.classList.remove('lock');
			});
		});
	}

	var tabsItems = document.querySelectorAll('[data-tab]');
	if(tabsItems){
		tabsItems.forEach(function(tabsItem) {
			tabsItem.addEventListener('click', function(event) {
				event.preventDefault();
				var tabParent = this.closest('.tabs');
				var tabActive = tabParent.querySelector('[data-tab].active');
				var contentActive = tabParent.querySelectorAll('[data-content].target');
				if (tabActive) {
					tabActive.classList.remove('active');
				}
				contentActive.forEach(function(contentActive){
					if (contentActive) {
						contentActive.classList.remove('target');
						contentActive.classList.remove('open');
					}	  
				});
				this.classList.add('active');
				const tabContent = this.getAttribute("data-tab");
				const tabId = tabParent.querySelectorAll(`[data-content="${tabContent}"]`);
				tabId.forEach(function(tabId){
					if (tabId) {
						tabId.classList.add('target');
						tabId.classList.add('open');
					}	  
				});
			});
		});
	}

	let menuLinkWithSub = document.querySelectorAll('.menu__link.with-sublist');
	if(menuLinkWithSub){
		menuLinkWithSub.forEach(function(menuLinkWithSub) {
			menuLinkWithSub.addEventListener('click', function(e) {
				e.preventDefault();
				menuLinkWithSub.parentNode.classList.toggle('active');
			});
		})
	}

	let sublistBack = document.querySelectorAll('.sublist__back');
	if(sublistBack){
		sublistBack.forEach(function(sublistBack) {
			sublistBack.addEventListener('click', function(e) {
				e.preventDefault();
				if(sublistBack.closest('.sublist__wrapper')){
					sublistBack.closest('.sublist__wrapper').classList.remove('target');
					sublistBack.closest('.sublist__wrapper').classList.remove('open');
				}else{
					sublistBack.closest('.menu__item')?.classList.remove('active');
				}
			});
		})
	}

	var faqs = document.querySelectorAll('.success__top');
	if(faqs){
		faqs.forEach(function(faq) {
			faq.addEventListener('click', function() {
				faq.parentNode.classList.toggle('active');
				slideToggle(faq.nextElementSibling);
			});
		});
	}

	function slideToggle(element) {
		var target = element.style;
		if (target.maxHeight) {
			target.maxHeight = null;
		} else {
			target.maxHeight = element.scrollHeight + 'px';
		}
	}	

	let mainBtn = document.querySelector('.main__bottom .button');
	if (document.querySelector('.main__slider')) {
		new Swiper('.main__slider', {
			slidesPerView: 1,
			spaceBetween: 10,
			loop: true,
			speed: 600,
			navigation: {
				nextEl: '.main__next',
				prevEl: '.main__prev',
			},
			on: {
				init(swiper) {
					updateMainBtnHref(swiper);
				},
				slideChange(swiper) {
					updateMainBtnHref(swiper);
				},
			},
		});
	}

	function updateMainBtnHref(swiper) {
		const activeSlide = swiper.slides[swiper.activeIndex];
		if (mainBtn && activeSlide) {
			mainBtn.setAttribute('href', activeSlide.getAttribute('href'));
		}
	}

	let categorySort = document.querySelector('.category__sort-header');
	if(categorySort){
		categorySort.addEventListener("click", function () {
			categorySort.parentNode.classList.toggle('active');
		});		
	}

	let categoryShow = document.querySelector('.category__show-header');
	if(categoryShow){
		categoryShow.addEventListener("click", function () {
			categoryShow.parentNode.classList.toggle('active');
		});		
	}

	let categoryFilter = document.querySelector('.category__filter');
	let filter = document.querySelector('.filter');
	let filterClose = document.querySelector('.filter__head img');
	if(categoryFilter){
		categoryFilter.addEventListener("click", function () {
			document.body.classList.add('filterlock');
			filter.classList.add('open');
		});		
	}
	if(filterClose){
		filterClose.addEventListener("click", function() {
			filter.classList.remove('open');
			document.body.classList.remove('filterlock');
		});
	}

	let filterItem = document.querySelectorAll('.filter__top');
	if(filterItem){
		filterItem.forEach(function(filterItem) {
			filterItem.addEventListener('click', function() {
				filterItem.parentNode.classList.toggle('active');
				slideToggle(filterItem.nextElementSibling);
			});
		});
	}

	document.addEventListener('click', function (e) {
		if (!search.contains(e.target) && !headerSearch.contains(e.target)) {
			search.classList.remove('active');
		}
		if (categorySort && !categorySort.contains(e.target) && !categorySort.parentNode.contains(e.target)) {
			categorySort.parentNode.classList.remove('active');
		}
		if (categoryShow && !categoryShow.contains(e.target) && !categoryShow.parentNode.contains(e.target)) {
			categoryShow.parentNode.classList.remove('active');
		}
	});

	let filterRange = document.querySelectorAll('.filter__range');
	if(filterRange) {
		filterRange.forEach(function(rangeEl) {
			const parent = rangeEl.closest('.filter__item');
			const inputs = parent.querySelectorAll('.filter__inputs input');
			const min = parseInt(rangeEl.dataset.min, 10);
			const max = parseInt(rangeEl.dataset.max, 10);

			noUiSlider.create(rangeEl, {
				start: [min, max],
				connect: true,
				range: {
					'min': min,
					'max': max
				},
				format: {
					to: function (value) {
						return Math.round(value);
					},
					from: function (value) {
						return Number(value);
					}
				}
			});

			rangeEl.noUiSlider.on('slide', function(values, handle) {
				inputs[handle].value = values[handle].toLocaleString('ru');
			});

			inputs.forEach(function(input, handle) {
				input.addEventListener('input', function() {
					this.value = this.value.replace(/[^\d\s]/g, '');
					const cleanedValue = this.value.replace(/\s+/g, '');
					rangeEl.noUiSlider.setHandle(handle, cleanedValue);
				});
			});
		});
	}

	const filterLinks = document.querySelectorAll("[data-filter]");
	const cards = document.querySelectorAll("[data-fitem]");
	if(filterLinks){
		cards.forEach(card => {
			card.classList.add('show');
		});
		filterLinks.forEach(link => {
			link.addEventListener("click", function (e) {
				e.preventDefault();
				filterLinks.forEach(link => link.classList.remove("active"));
				this.classList.add("active");
				const filter = this.getAttribute("data-filter") || this.textContent.trim('');
				cards.forEach(card => {
					const cardFilter = card.getAttribute("data-fitem");
					if (filter === "Все" || filter === cardFilter) {
						card.classList.remove('hide');
						card.classList.remove('show');
						setTimeout(() => {
							card.classList.add('show');
						})
					} else {
						card.classList.add('hide');
						card.classList.remove('show');
					}
				});
			});
		});
	}

	if (document.querySelector('.post__slider')) {
		new Swiper('.post__slider', {
			slidesPerView: 3,
			spaceBetween: 20,
			loop: false,
			speed: 600,
			breakpoints: {
				1101: {
					spaceBetween: 20,
					slidesPerView: 3,
				},
				1024: {
					spaceBetween: 20,
					slidesPerView: 2,
				},
				768: {
					spaceBetween: 20,
					slidesPerView: 3,
				},
				600: {
					spaceBetween: 20,
					slidesPerView: 2,
				},
				0: {
					spaceBetween: 10,
					slidesPerView: 1,
				},
			},
		});
	}

	var productMore = document.querySelectorAll('.product__more');
	if(faqs){
		productMore.forEach(function(more) {
			more.addEventListener('click', function(e) {
				e.preventDefault();
				more.parentNode.classList.toggle('active');
			});
		});
	}	

	if(document.querySelector('.product__slider')) {
		new Swiper('.product__slider', {
			spaceBetween: 0,
			slidesPerView: 1,
			loop: true,
			navigation: {
				nextEl: '.product__next',
				prevEl: '.product__prev',
			},
			thumbs: {
				swiper: '.product__navslider',
			},
		});

		new Swiper('.product__navslider', {
			spaceBetween: 10,
			loop: true,
			slidesPerView: 4,
			slideToClickedSlide: true,
			breakpoints: {
				1101: {
					slidesPerView: 4,
				},
				1024: {
					slidesPerView: 3,
				},
				767: {
					slidesPerView: 6,
				},
				500: {
					slidesPerView: 4,
				},
				0: {
					slidesPerView: 3,
				},
			}
		});
	}

	if(document.querySelector('[data-fancybox]')){
		Fancybox.bind('[data-fancybox]', {
			Images: {
				zoom: false,
			},
			Thumbs: {
				type: "classic",
			},
		});
	}

	let copyBtn = document.getElementById('copyButton');
	if(copyBtn){
		copyBtn.addEventListener('click', function () {
			const contacts = this.closest('.contacts');
			const rows = contacts.querySelectorAll('.products__row');
			let textToCopy = [];
			rows.forEach(row => {
				const label = row.querySelector('p:nth-child(1)').textContent.trim();
				const value = row.querySelector('p:nth-of-type(2)').textContent.trim();
				textToCopy.push(`${label}: ${value}`);
			});

			const result = textToCopy.join('\n');

			navigator.clipboard.writeText(result).then(() => {
				const notification = document.getElementById('copyNotification');
				notification.classList.add('show');
				setTimeout(() => {
					notification.classList.remove('show');
				}, 500);
			});
		});
	}

	let formFile = document.querySelectorAll('.form__file input');
	if(formFile){
		formFile.forEach(function(formFile) {
			formFile.addEventListener('change', function() {
				let formFileName = formFile.nextElementSibling;
				if (formFile.files.length > 0) {
					formFileName.textContent = formFile.files[0].name;
				} else {
					formFileName.textContent = 'Прикрепить файл';
				}
			});
		});
	}

	if (document.getElementById('map')) {
		ymaps.ready(init);
		function init() {
			const map = new ymaps.Map("map", {
				center: [55.76, 50.64],
				zoom: 4
			});

			const points = [
				{
					coords: [55.7558, 37.6176],
					name: "Москва",
					content: "634",
					address: "Москва, ул. Примерная, д. 1",
					phone: "+7 495 000-00-00",
					email: "info@felisatti.ru"
				},
				{
					coords: [56.8389, 60.6057],
					name: "Екатеринбург",
					content: "24",
					address: "Екатеринбург, ул. Центральная, д. 5",
					phone: "+7 343 111-22-33",
					email: "info@ekb.ru"
				},
				{
					coords: [55.0084, 82.9357],
					name: "Новосибирск",
					content: "4",
					address: "Новосибирск, ул. Ленина, д. 7",
					phone: "+7 383 123-45-67",
					email: "info@nsk.ru"
				},
				{
					coords: [53.3606, 83.7636],
					name: "Барнаул",
					content: "3",
					address: "Барнаул, ул. Советская, д. 12",
					phone: "+7 3852 999-888",
					email: "info@barnaul.ru"
				},
				{
					coords: [53.383, 58.983],
					name: "Магнитогорск",
					content: "ИП Трухин Алексей Сергеевич",
					address: "455048, Магнитогорск, ул. Свободы, д. 7а",
					phone: "+7 499 038-20-90",
					email: "info@teikraft.ru"
				}
			];

			const clusterer = new ymaps.Clusterer({
				preset: 'islands#redClusterIcons',
				groupByCoordinates: false,
				clusterDisableClickZoom: false,
				clusterOpenBalloonOnClick: true
			});

			const geoObjects = [];

			points.forEach((point) => {
				const placemark = new ymaps.Placemark(point.coords, {
				hintContent: point.name,
				balloonContent: `
					<div class="map__balloon">
						<b>${point.name}</b>
						<div class="map__balloon-item">
							<b>Адрес:</b> <span>${point.address}</span> 
						</div>
						<div class="map__balloon-item">
							<b>Телефон:</b> <a href="tel:${point.phone}">${point.phone}</a>
						</div>
						<div class="map__balloon-item">
							<b>Email:</b> <a href="mailto:${point.email}">${point.email}</a>
						</div>
						</div>
					`
				}, {
					iconLayout: 'default#image',
					iconImageHref: '../img/map.svg', // заменить на свою иконку
					iconImageSize: [44, 44],
					iconImageOffset: [-22, -22],
				});
		
				geoObjects.push(placemark);
			});

			clusterer.add(geoObjects);
			map.geoObjects.add(clusterer);

			document.getElementById('regionInput').addEventListener('input', function () {
				const query = this.value.trim().toLowerCase();
		
				clusterer.removeAll();
				const filtered = geoObjects.filter((placemark, index) => {
					const point = points[index];
					const match = point.name.toLowerCase().includes(query) || point.address.toLowerCase().includes(query);
					placemark.options.set('visible', match);
					return match;
				});
				clusterer.add(filtered);
				if (filtered.length === 1) {
					const firstCoords = points[geoObjects.indexOf(filtered[0])].coords;
					map.setCenter(firstCoords, 10, {
						duration: 500,
						checkZoomRange: true,
						timingFunction: 'ease-in-out'
					});
				} else{
					map.setCenter([55.76, 50.64], 4, {
						duration: 500,
						checkZoomRange: true,
						timingFunction: 'ease-in-out'
					});
				}
			});
		}
	}

	const popupButton = document.querySelectorAll("[data-popup]");
	if(popupButton){
		popupButton.forEach(function (popupButton) {
			popupButton.addEventListener("click", function (event) {
				event.preventDefault();
				let activePopup = document.querySelector('.popup.open');
				if (activePopup) {
					activePopup.classList.remove('open');
					body.classList.remove('popuplock');
				}
				const dataPopup = this.getAttribute("data-popup");
				const dataClassPopup = document.querySelector(`${dataPopup}`);
				if (dataClassPopup !== null) {
					dataClassPopup.classList.add("open");
					body.classList.add('popuplock');
				}

			});
		});
	}
	var popupClose = document.querySelectorAll('.popup__close, .popup__bg');
	if(popupClose){
		popupClose.forEach(function(popupClose) {
			popupClose.addEventListener('click', function(event) {
				event.preventDefault();
				body.classList.remove('popuplock');
				popupClose.closest('.popup').classList.remove('open');
			});
		});
	}
	
});