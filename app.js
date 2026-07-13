// ==========================================
// 1. ഗ്ലോബൽ ക്രമീകരണങ്ങൾ (GLOBAL SETTINGS)
// ==========================================
console.log("നവയുഗ ക്ലബ് ആപ്പ് സിസ്റ്റം ലൈവ് ആണ്!");

// 🚀 ഗൂഗിളിന്റെ പുതിയ പോളിസി അനുസരിച്ചുള്ള ലോഗോ ലിങ്ക് (lh3.googleusercontent.com)
const DRIVE_LOGO = "https://lh3.googleusercontent.com/d/1IUNqvKYZDq_YjKi_jSJtFwpBW31ORy8P";
// 🌐 നിങ്ങളുടെ ലൈവ് ഗൂഗിൾ വെബ് ആപ്പ് ലിങ്ക്
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycby96lV6JOLU7vFekEkYTIp33OjiEJQW6am4crpEWyF1nZPCuoryKMv9-Fb7qliS7Ovmqg/exec';

// ==========================================
// 2. ഗ്ലോബൽ മെനു ഇൻജക്ഷൻ സിസ്റ്റം (DYNAMIC HEADER)
// ==========================================
function loadGlobalMenu() {
    const headerPlace = document.getElementById('header-placeholder');
    if (!headerPlace) return;

    let currentFile = window.location.pathname.split("/").pop();
    if (currentFile === "" || !currentFile) {
        currentFile = "index.html";
    }

    const loggedInUser = localStorage.getItem('loggedInUser');

    let authHTML = '';
    let mobileLogoutHTML = '';

    if (loggedInUser) {
        authHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <div class="user-profile" style="background: #198754; display: flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 5px;">
                    <a href="profile.html" style="color:#ffffff; text-decoration: none;">
                        <i class="fa-solid fa-user"></i> <span>${loggedInUser}</span>
                    </a>
                </div>
                <button class="header-logout" onclick="logoutUser(event)" style="background: #dc3545; color: white; border: none; padding: 6px 12px; border-radius: 5px; cursor: pointer; font-weight: bold; display: flex; align-items: center; gap: 5px;">
                    <i class="fa-solid fa-right-from-bracket"></i> ലോഗൗട്ട്
                </button>
            </div>
        `;
        mobileLogoutHTML = `<a href="#" class="nav-logout" onclick="logoutUser(event)" style="color: #ffcbd1; font-weight: bold;"><i class="fa-solid fa-right-from-bracket"></i> ലോഗൗട്ട്</a>`;
    } else {
        authHTML = `
            <div class="user-profile" style="background: #0d6efd; cursor: pointer; padding: 6px 15px; border-radius: 5px;" onclick="window.location.href='auth.html'">
                <i class="fa-solid fa-lock"></i> <span>ലോഗിൻ</span>
            </div>
        `;
    }

    headerPlace.innerHTML = `
        <header>
            <div class="logo" style="display: flex; align-items: center; gap: 10px;">
                <a href="index.html">
                    <img src="${DRIVE_LOGO}" alt="Logo" style="height: 42px; width: 42px; border-radius: 50%; object-fit: cover;">
                </a>
                <span><a href="index.html" style="color:#ffffff; text-decoration: none;">നവയുഗ ക്ലബ്</a></span>
            </div>
            <div class="menu-toggle" id="mobile-menu-btn"><i class="fa-solid fa-bars"></i></div>
            <nav id="nav-links-box">
                <a href="index.html" class="${currentFile === 'index.html' ? 'active' : ''}">ഹോം</a>
                <a href="library.html" class="${currentFile === 'library.html' || currentFile === 'booking.html' ? 'active' : ''}">ലൈബ്രറി</a>
                <a href="gallery.html" class="${currentFile === 'gallery.html' ? 'active' : ''}">ഗാലറി</a>
                <a href="events.html" class="${currentFile === 'events.html' ? 'active' : ''}">പരിപാടികൾ</a>
                <a href="post.html" class="${currentFile === 'post.html' ? 'active' : ''}">പോസ്റ്റ്</a>
                <a href="vote.html" class="${currentFile === 'vote.html' ? 'active' : ''}">വോട്ട്</a>
                <a href="about.html" class="${currentFile === 'about.html' ? 'active' : ''}">ഞങ്ങളെക്കുറിച്ച്</a>
                ${mobileLogoutHTML}
            </nav>
            <div class="header-auth-zone" id="desktop-auth-box">
                ${authHTML}
            </div>
        </header>
    `;

    const menuBtn = document.getElementById('mobile-menu-btn');
    const linksBox = document.getElementById('nav-links-box');
    if (menuBtn && linksBox) {
        menuBtn.addEventListener('click', () => {
            linksBox.classList.toggle('show-menu');
            menuBtn.querySelector('i').className = linksBox.classList.contains('show-menu') ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        });
    }
}

// 🔄 ഗൂഗിൾ ഡ്രൈവ് ലിങ്കുകളെ പുതിയ ഡയറക്ട് ഇമേജ് ലിങ്കായി മാറ്റുന്ന ഫങ്ഷൻ
function cleanDriveLink(url) {
    if (!url) return '';
    const strUrl = url.toString().trim();
    const normalized = strUrl.replace(/\s+/g, '');
    const driveIdMatch = normalized.match(/\/d\/([^/]+)/) || normalized.match(/id=([^&]+)/) || normalized.match(/googleusercontent\.com\/d\/([^/?]+)/);
    
    if (driveIdMatch && driveIdMatch[1]) {
        return `https://drive.google.com/uc?export=view&id=${driveIdMatch[1]}`;
    }
    if (normalized.includes('uc?export=view') || normalized.includes('uc?export=download')) {
        return normalized.replace('uc?export=download', 'uc?export=view');
    }
    return normalized;
}

function buildDriveImageUrls(url) {
    const primary = cleanDriveLink(url);
    const urls = [];
    if (!primary) return urls;
    urls.push(primary);
    
    const idMatch = primary.match(/id=([^&]+)/);
    if (idMatch && idMatch[1]) {
        urls.push(`https://drive.google.com/uc?export=download&id=${idMatch[1]}`);
        urls.push(`https://drive.google.com/thumbnail?id=${idMatch[1]}`);
        urls.push(`https://drive.google.com/thumbnail?sz=w320&id=${idMatch[1]}`);
        urls.push(`https://docs.google.com/uc?export=view&id=${idMatch[1]}`);
        urls.push(`https://docs.google.com/uc?export=download&id=${idMatch[1]}`);
    }
    if (primary.includes('uc?export=view')) {
        urls.push(primary.replace('uc?export=view', 'uc?export=download'));
    }
    if (primary.includes('uc?export=download')) {
        urls.push(primary.replace('uc?export=download', 'uc?export=view'));
    }
    return [...new Set(urls.filter(Boolean))];
}

function tryDriveFallback(img, urlArray) {
    if (!img) return;
    let urls = urlArray;
    
    if (!Array.isArray(urls)) {
        const datasetValue = img.dataset && img.dataset.fallback;
        if (typeof urlArray === 'string' && urlArray.trim()) {
            try {
                urls = JSON.parse(decodeURIComponent(urlArray));
            } catch (e) {
                try { urls = JSON.parse(urlArray); } catch (e2) { urls = null; }
            }
        } else if (datasetValue) {
            try {
                urls = JSON.parse(decodeURIComponent(datasetValue));
            } catch (e) {
                try { urls = JSON.parse(datasetValue); } catch (e2) { urls = null; }
            }
        }
    }
    
    if (!Array.isArray(urls) || urls.length === 0) {
        img.onerror = null;
        img.src = 'https://placehold.co/600x400?text=Image+Not+Found';
        return;
    }
    
    const current = img.src || '';
    const index = urls.findIndex(u => u === current);
    const nextIndex = index < 0 ? 0 : index + 1;
    
    if (nextIndex >= urls.length) {
        img.onerror = null;
        img.src = 'https://placehold.co/600x400?text=Image+Not+Found';
        return;
    }
    
    img.onerror = function() { tryDriveFallback(img, urls); };
    img.src = urls[nextIndex];
}

// 🚪 ലോഗൗട്ട് ഫങ്ഷൻ
function logoutUser(event) {
    if (event) event.preventDefault();
    if (confirm("നിങ്ങൾക്ക് അക്കൗണ്ടിൽ നിന്നും ലോഗൗട്ട് ചെയ്യണോ?")) {
        localStorage.clear();
        alert("നിങ്ങൾ വിജയകരമായി ലോഗൗട്ട് ചെയ്തിരിക്കുന്നു.");
        window.location.href = "index.html";
    }
}

// 🔐 പേജ് സെക്യൂരിറ്റി ചെക്ക്
function checkPageSecurity() {
    let currentFile = window.location.pathname.split("/").pop();
    if (currentFile === "booking.html" && !localStorage.getItem('loggedInUser')) {
        alert("ബുക്കിംഗ് ചെയ്യുന്നതിനായി ദയവായി ആദ്യം ലോഗിൻ ചെയ്യുക!");
        window.location.href = "auth.html";
    }
}

// ==========================================
// 3. ഹോം പേജ് ഇമേജ് സ്ലൈഡർ ലോജിക്
// ==========================================
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slider .slide');
    if (slides.length === 0) return;
    let currentSlide = 0;
    setInterval(() => {
        slides[currentSlide].classList.remove('active-slide');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active-slide');
    }, 4000);
}

// ==========================================
// 3.5. താല്ക്കാലിക പ്ലേസ്‌ഹോൾдер ചിത്രങ്ങൾ തിരുത്തുന്ന ഫങ്ഷൻ
// ==========================================
function fixStaticPlaceholderImages() {
    // 1. ക്ലബ്ബ് ചിത്രത്തിനുള്ള ലിങ്ക് തിരുത്തുന്നു
    const clubImg = document.querySelector('.club-intro img');
    if (clubImg && (clubImg.src.includes('club.png') || clubImg.src.includes('picture/3') || clubImg.getAttribute('src') === 'https://lh3.googleusercontent.com/d/1-zBHmY4ZzUU5E-QGptbOeTDFJQyTaK6v')) {
        clubImg.src = "https://lh3.googleusercontent.com/d/1-zBHmY4ZzUU5E-QGptbOeTDFJQyTaK6v";
    }

    // 2. കുട്ടികളുടെ നേട്ടങ്ങൾ സെക്ഷനിലെ താല്ക്കാലിക ചിത്രങ്ങൾ തിരുത്തുന്നു
    const carouselImgs = document.querySelectorAll('.scroll-carousel .carousel-item img');
    carouselImgs.forEach(img => {
        const currentSrc = img.getAttribute('src') || '';
        if (currentSrc.includes('picture/') || currentSrc.includes('googleusercontent.com')) {
            img.src = "https://lh3.googleusercontent.com/d/1aKay44TSxlxb1n-F9MeCmYM3agZctf0p";
        }
    });
}

// ==========================================
// 4. ലൈബ്രറി പുസ്തകങ്ങൾ കാണിക്കാനുള്ള ലോജിക് (SEARCH, SORT, PAGINATION ENABLED)
// ==========================================
let allLibraryBooks = []; 
let activeLibraryBooks = []; 
let libraryCurrentPage = 1;
const booksPerPage = 10; 

async function fetchLibraryBooks() {
    const bookListContainer = document.getElementById('live-book-list');
    if (!bookListContainer) return; 

    window.handleLibraryBooks = function(books) {
        if (!books || books.length === 0) {
            bookListContainer.innerHTML = `<p style="text-align: center;">ലൈബ്രറിയിൽ പുസ്തകങ്ങൾ ഒന്നും കണ്ടെത്തിയില്ല!</p>`;
            return;
        }

        allLibraryBooks = books;
        activeLibraryBooks = [...allLibraryBooks];

        initFilterControls();
        processAndRenderLibrary();
    };

    const script = document.createElement('script');
    script.src = `${WEB_APP_URL}?action=getBooks&callback=handleLibraryBooks`;
    script.onerror = function(err) {
        console.error('Library load failed', err);
        bookListContainer.innerHTML = `<p style="text-align: center; color: red;">ലൈബ്രറി ഡാറ്റ ലഭിച്ചില്ല. വീണ്ടും ശ്രമിക്കുക.</p>`;
    };
    document.body.appendChild(script);
    return;
}

function initFilterControls() {
    const searchInput = document.getElementById('book-search-input');
    const sortSelect = document.getElementById('book-sort-select');

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            libraryCurrentPage = 1; 
            processAndRenderLibrary();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            processAndRenderLibrary();
        });
    }
}

function processAndRenderLibrary() {
    const searchInput = document.getElementById('book-search-input');
    const sortSelect = document.getElementById('book-sort-select');

    let processed = [...allLibraryBooks];

    if (searchInput && searchInput.value.trim() !== "") {
        const query = searchInput.value.toLowerCase().trim();
        processed = processed.filter(book => {
            const name = (book.bookName || '').toLowerCase();
            const author = (book.authorName || '').toLowerCase();
            return name.includes(query) || author.includes(query);
        });
    }

    if (sortSelect) {
        const sortValue = sortSelect.value;
        if (sortValue === 'az') {
            processed.sort((a, b) => (a.bookName || '').localeCompare(b.bookName || '', 'ml'));
        } else if (sortValue === 'newest') {
            processed.sort((a, b) => String(b.bookId).localeCompare(String(a.bookId)));
        }
    }

    activeLibraryBooks = processed;
    renderLibrarySlice();
    renderPaginationControls();
}

function renderLibrarySlice() {
    const bookListContainer = document.getElementById('live-book-list');
    bookListContainer.innerHTML = '';

    if (activeLibraryBooks.length === 0) {
        bookListContainer.innerHTML = `<p style="text-align: center; padding: 20px; color:#666;">ഫലങ്ങൾ ഒന്നും കണ്ടെത്തിയില്ല!</p>`;
        return;
    }

    const startIndex = (libraryCurrentPage - 1) * booksPerPage;
    const endIndex = startIndex + booksPerPage;
    const paginatedSlice = activeLibraryBooks.slice(startIndex, endIndex);

    paginatedSlice.forEach(book => {
        const isUnavailable = book.status && book.status.toString().trim().toLowerCase() === 'not available';
        const avgRating = book.ratingCount > 0 ? Math.round(book.totalStars / book.ratingCount) : 0;

        let buttonHTML = isUnavailable 
            ? `<button class="btn booked-btn" disabled style="background-color: #6c757d; cursor: not-allowed; width: 120px;">Booked</button>`
            : `<button class="btn book-now-btn" style="width: 120px;">ബുക്ക് ചെയ്യുക</button>`;

        let starsHTML = '';
        for (let starValue = 1; starValue <= 5; starValue++) {
            starsHTML += `<span class="star ${starValue <= avgRating ? 'selected' : ''}">★</span>`;
        }

        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.setAttribute('data-id', book.bookId);
        
        const bookingDetails = isUnavailable && book.expectedReturn && book.bookedUserName
            ? `<p style="margin:10px 0 0; color:#b02a37; font-size:13px;"> ${book.expectedReturn} ന് തിരികെ ക്ലബ്ബിൽ എത്തുമെന്ന് പ്രദീക്ഷിക്കുന്നു.`
            : '';
            
        bookCard.innerHTML = `
            <div class="book-info">
                <h3 class="b-title" style="color: #0f5132; margin-bottom: 5px;">${book.bookName}</h3>
                <p class="b-author" style="font-style: italic; color: #555; margin-bottom: 8px;">${book.authorName}</p>
                <p class="b-desc" style="font-size: 14px; color: #666; margin-bottom: 10px;">${book.description}</p>
                <span class="status-tag" style="font-size: 12px; font-weight: bold; color: ${isUnavailable ? '#dc3545' : '#198754'};">
                    <i class="fa-solid ${isUnavailable ? 'fa-circle-xmark' : 'fa-circle-check'}"></i> ${isUnavailable ? 'നിലവിൽ ലഭ്യമല്ല' : 'ലഭ്യമാണ്'}
                </span>
                ${bookingDetails}
            </div>
            <div class="book-actions" style="text-align: right; display: flex; flex-direction: column; align-items: flex-end; justify-content: space-between;">
                <div class="star-rating-block">
                    <div class="star-rating">${starsHTML}</div>
                    <small style="color:#888; font-size:11px;">(${book.ratingCount} റേറ്റിംഗുകൾ)</small>
                </div>
                ${buttonHTML}
            </div>`;
        bookListContainer.appendChild(bookCard);
    });

    activateBookButtons();
}

function renderPaginationControls() {
    const paginationContainer = document.getElementById('library-pagination');
    if (!paginationContainer) return;
    paginationContainer.innerHTML = '';

    const totalPages = Math.ceil(activeLibraryBooks.length / booksPerPage);
    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.innerText = i;
        pageBtn.style.padding = '6px 12px';
        pageBtn.style.border = '1px solid #198754';
        pageBtn.style.borderRadius = '4px';
        pageBtn.style.cursor = 'pointer';
        
        if (i === libraryCurrentPage) {
            pageBtn.style.background = '#198754';
            pageBtn.style.color = '#fff';
        } else {
            pageBtn.style.background = '#fff';
            pageBtn.style.color = '#198754';
        }

        pageBtn.addEventListener('click', () => {
            libraryCurrentPage = i;
            renderLibrarySlice();
            renderPaginationControls();
            window.scrollTo({ top: document.querySelector('.filter-bar').offsetTop - 20, behavior: 'smooth' });
        });

        paginationContainer.appendChild(pageBtn);
    }
}

function activateBookButtons() {
    const bookCards = document.querySelectorAll('.book-card');
    bookCards.forEach(card => {
        const bookBtn = card.querySelector('.book-now-btn');
        if (!bookBtn) return;

        bookBtn.addEventListener('click', () => {
            if (!localStorage.getItem('loggedInUser')) {
                alert('പുസ്തകം ബുക്ക് ചെയ്യുന്നതിനായി ദയവായി ആദ്യം ലോഗിൻ ചെയ്യുക!');
                window.location.href = "auth.html";
                return;
            }
            localStorage.setItem('selectedBookId', card.getAttribute('data-id'));
            localStorage.setItem('selectedBookName', card.querySelector('.b-title').innerText);
            localStorage.setItem('selectedBookAuthor', card.querySelector('.b-author').innerText);
            window.location.href = "booking.html";
        });
    });
}

// ==========================================
// 5. ബുക്കിംഗ് ഫോം സബ്മിഷൻ ലോജിക്
// ==========================================
function initBookingForm() {
    const reservationForm = document.getElementById('library-reservation-form');
    if (!reservationForm) return;

    const userField = document.getElementById('form-user-name');
    const bookField = document.getElementById('form-book-name');
    const authorField = document.getElementById('form-author-name');
    const dateField = document.getElementById('form-booked-date');

    if (userField) userField.value = localStorage.getItem('loggedInUser') || "";
    if (bookField) bookField.value = localStorage.getItem('selectedBookName') || "തിരഞ്ഞെടുത്തിട്ടില്ല";
    if (authorField) authorField.value = localStorage.getItem('selectedBookAuthor') || "";
    if (dateField) dateField.value = new Date().toISOString().split('T')[0];

    reservationForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = reservationForm.querySelector('button[type="submit"]');
        submitBtn.innerText = "സമർപ്പിക്കുന്നു...";
        submitBtn.disabled = true;

        const bookingData = {
            action: 'addBooking',
            bookingId: "BK-" + Math.floor(1000 + Math.random() * 9000),
            userName: localStorage.getItem('loggedInUser') || "",
            bookId: localStorage.getItem('selectedBookId'),
            bookName: bookField.value,
            authorName: authorField.value,
            bookedDate: dateField.value,
            returnDate: document.getElementById('form-return-date').value
        };

        try {
            await fetch(WEB_APP_URL, { 
                method: 'POST', 
                body: JSON.stringify(bookingData) 
            });
            alert("ബുക്കിംഗ് വിജയകരമായി സമർപ്പിച്ചു!");
            window.location.href = "library.html";
        } catch (error) {
            alert("പരാജയപ്പെട്ടു. ദയവായി വീണ്ടും ശ്രമിക്കുക.");
            submitBtn.innerText = "ബുക്കിംഗ് സമർപ്പിക്കുക";
            submitBtn.disabled = false;
        }
    });
}

// ==========================================
// 6. ഹോം പേജ് ഡാറ്റ ലോഡിങ് ലോജിക് (Notices & Achievements)
// ==========================================
async function loadHomeDynamicData() {
    const noticeContainer = document.getElementById('live-notices-list') || document.querySelector('.notice-grid');
    const achievementContainer = document.getElementById('live-achievements-list') || document.querySelector('.scroll-carousel');

    if (noticeContainer) {
        try {
            const res = await fetch(`${WEB_APP_URL}?action=getNotices`);
            const notices = await res.json();
            if (notices && notices.length > 0) {
                noticeContainer.innerHTML = '';
                notices.forEach(n => {
                    noticeContainer.innerHTML += `
                        <div class="notice-card">
                            <h4>${n.title || n.heading || ''}</h4>
                            <p>${n.content || n.details || ''}</p>
                        </div>`;
                });
            }
        } catch(e) { console.log("Notice load error", e); }
    }

    if (achievementContainer) {
        try {
            const res = await fetch(`${WEB_APP_URL}?action=getAchievements`);
            const achievements = await res.json();
            if (achievements && achievements.length > 0) {
                achievementContainer.innerHTML = '';
                achievements.forEach(a => {
                    const rawImgUrl = a.imageUrl || a.image || a.imageLink || a.Image || a.ImageUrl || '';
                    const imgUrls = buildDriveImageUrls(rawImgUrl);
                    const mainImg = imgUrls[0] || 'https://lh3.googleusercontent.com/d/1aKay44TSxlxb1n-F9MeCmYM3agZctf0p';
                    const titleText = a.title || a.name || a.heading || a.Title || a.Name || '';

                    achievementContainer.innerHTML += `
                        <div class="carousel-item" style="text-align:center; min-width:220px;">
                            <img src="${mainImg}" data-fallback="${encodeURIComponent(JSON.stringify(imgUrls))}" alt="Achievement" style="width:100%; height:300px; object-fit:cover; border-radius:4px; margin-bottom:8px;" onerror="tryDriveFallback(this)">
                            <p style="margin-top:8px; font-weight:bold; font-size:16px;">${titleText}</p>
                        </div>`;
                });
            }
        } catch(e) { console.log("Achievement load error", e); }
    }
}

// ==========================================
// 6.5. ഗാലറി ലോജിക് (GALLERY WITH 20 BATCH PAGINATION)
// ==========================================
let masterPhotosList = [];
let itemsToDisplay = 20;

async function loadGallery() {
    const grid = document.getElementById('live-gallery-grid');
    if (!grid) return;

    try {
        const res = await fetch(`${WEB_APP_URL}?action=gallery`);
        masterPhotosList = await res.json();
        renderGalleryContent();
    } catch (e) {
        console.error("Gallery view error: ", e);
        grid.innerHTML = `<p style="text-align: center; grid-column: 1/-1; color:red;">ചിത്രങ്ങൾ ലോഡ് ചെയ്യുന്നതിൽ പരാജയപ്പെട്ടു.</p>`;
    }
}

function renderGalleryContent() {
    const grid = document.getElementById('live-gallery-grid');
    const paginationBox = document.getElementById('gallery-pagination-box');
    if (!grid || !paginationBox) return;

    grid.innerHTML = '';
    paginationBox.innerHTML = '';

    if (!masterPhotosList || masterPhotosList.length === 0) {
        grid.innerHTML = `<p style="text-align: center; grid-column: 1/-1; color:#888;">ഗാലറിയിൽ ചിത്രങ്ങൾ ഒന്നും കണ്ടെത്തിയില്ല!</p>`;
        return;
    }

    const activeBatch = masterPhotosList.slice(0, itemsToDisplay);

    activeBatch.forEach(photo => {
        const imgUrls = buildDriveImageUrls(photo.imageUrl || '');
        const mainImg = imgUrls[0] || 'https://placehold.co/600x400?text=Image+Not+Found';
        grid.innerHTML += `
            <div class="gallery-card">
                <img src="${mainImg}" alt="Gallery Image" data-fallback="${encodeURIComponent(JSON.stringify(imgUrls))}" onerror="tryDriveFallback(this)">
                <div class="card-details">
                    <h4>${photo.caption}</h4>
                    <p><i class="fa-solid fa-user"></i> By: ${photo.userName}</p>
                    <div class="gallery-actions">
                        <small style="color: #999;"><i class="fa-solid fa-calendar-days"></i> ${photo.date}</small>
                        <button class="like-btn" onclick="likePhoto('${photo.imageUrl}', this)">
                            ❤️ <span class="like-count">${photo.likes || 0}</span>
                        </button>
                    </div>
                </div>
            </div>`;
    });

    if (masterPhotosList.length > itemsToDisplay) {
        paginationBox.innerHTML = `
            <button class="show-more-btn" onclick="expandGalleryBatch()">
                <i class="fa-solid fa-circle-chevron-down"></i> കൂടുതൽ കാണുക (Show More)
            </button>`;
    }
}

function expandGalleryBatch() {
    itemsToDisplay += 20;
    renderGalleryContent();
}

async function likePhoto(photoUrl, btn) {
    const userName = localStorage.getItem('loggedInUser');
    if (!userName) { 
        alert("ലൈക്ക് ചെയ്യാൻ ലോഗിൻ ചെയ്യുക!"); 
        return; 
    }
    btn.disabled = true;

    try {
        const response = await fetch(WEB_APP_URL, {
            method: 'POST',
            body: JSON.stringify({ action: 'likePhoto', photoId: photoUrl, userName: userName })
        });
        const result = await response.json();
        if (result.status === "success") {
            loadGallery(); 
        } else {
            alert(result.message);
            btn.disabled = false;
        }
    } catch(err) {
        btn.disabled = false;
    }
}

// ==========================================
// 6.6. പോസ്റ്റ് ലോജിക് (POSTS WITH 20 BATCH PAGINATION)
// ==========================================
let masterPostsList = [];
let postsToDisplay = 20;

function setPostStatus(message, type) {
    const statusBox = document.getElementById('post-status');
    if (!statusBox) return;
    statusBox.textContent = message;
    statusBox.className = 'status-message ' + (type === 'error' ? 'error' : 'success');
    statusBox.style.display = 'block';
}

function clearPostStatus() {
    const statusBox = document.getElementById('post-status');
    if (!statusBox) return;
    statusBox.style.display = 'none';
    statusBox.textContent = '';
}

function renderPostSlice() {
    const list = document.getElementById('posts-list');
    const paginationBox = document.getElementById('posts-pagination-box');
    if (!list || !paginationBox) return;

    list.innerHTML = '';
    paginationBox.innerHTML = '';

    if (!masterPostsList || masterPostsList.length === 0) {
        list.innerHTML = '<p>കൂടുതൽ പോസ്റ്റുകൾ ലഭ്യമല്ല.</p>';
        return;
    }

    const currentSlice = masterPostsList.slice(0, postsToDisplay);

    currentSlice.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.innerHTML = `
            <h3>${post.title || 'Untitled'}</h3>
            <p>${post.content || ''}</p>
            <div class="meta">
                <span><i class="fa-solid fa-user"></i> ${post.userName || 'അജ്ഞാതം'}</span>
                <span><i class="fa-solid fa-heart"></i> ${post.likeCount || 0} ലൈക്ക്</span>
                <span><i class="fa-solid fa-comments"></i> ${post.commentCount || 0} അഭിപ്രായങ്ങൾ</span>
                <span><i class="fa-solid fa-calendar-days"></i> ${post.createdDate || ''}</span>
            </div>
            <div class="post-actions">
                <button class="like-btn" data-post-id="${post.postId}">Like</button>
                <button class="comment-btn" data-post-id="${post.postId}">Comments</button>
            </div>
        `;
        list.appendChild(card);
    });

    attachPostActions();

    if (masterPostsList.length > postsToDisplay) {
        paginationBox.innerHTML = `
            <button class="show-more-btn" onclick="expandPostsBatch()">
                <i class="fa-solid fa-circle-chevron-down"></i> കൂടുതൽ കാണുക (Show More)
            </button>`;
    }
}

function expandPostsBatch() {
    postsToDisplay += 20;
    renderPostSlice();
}

function saveLikedUser(postId, userName) {
    if (!postId || !userName) return;
    try {
        const keys = [`postLikes:${postId}`, `likedUsers:${postId}`, `postLikedUsers:${postId}`, `likes:${postId}`];
        const existingMap = JSON.parse(localStorage.getItem('postLikesMap') || '{}');
        const existing = Array.isArray(existingMap[postId]) ? existingMap[postId] : [];
        const merged = [...new Set([...existing, userName].filter(Boolean))];

        existingMap[postId] = merged;
        localStorage.setItem('postLikesMap', JSON.stringify(existingMap));

        keys.forEach(key => {
            localStorage.setItem(key, JSON.stringify(merged));
        });
    } catch (err) {
        console.error('saveLikedUser error', err);
    }
}

function attachPostActions() {
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.replaceWith(btn.cloneNode(true));
    });

    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const postId = btn.getAttribute('data-post-id');
            const userName = localStorage.getItem('loggedInUser');
            if (!userName) { 
                setPostStatus('ലൈക്ക് ചെയ്യാൻ ദയവായി ലോഗിൻ ചെയ്യുക.', 'error'); 
                return; 
            }
            try {
                const result = await submitJsonpAction('addLike', { postId, userName });
                saveLikedUser(postId, userName);
                if (result && result.status === 'success') {
                    setPostStatus('ലൈക്ക് ചേർത്തു.', 'success');
                } else {
                    setPostStatus(result && result.message ? result.message : 'ലൈക്ക് ലോക്കൽ ആയി സേവ് ചെയ്തു.', 'success');
                }
                fetchPosts();
            } catch (err) {
                saveLikedUser(postId, userName);
                setPostStatus('ലൈക്ക് ലോക്കൽ ആയി സേവ് ചെയ്തു. ബാക്കെൻഡ് ലഭ്യമല്ല.', 'success');
                fetchPosts();
            }
        });
    });

    document.querySelectorAll('.comment-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const postId = btn.getAttribute('data-post-id');
            window.location.href = `comment.html?postId=${encodeURIComponent(postId)}`;
        });
    });
}

function submitJsonpAction(action, params) {
    return new Promise((resolve, reject) => {
        const callbackName = 'jsonpCallback_' + Math.random().toString(36).substring(2, 10);
        window[callbackName] = function(result) {
            delete window[callbackName];
            resolve(result || { status: 'error', message: 'Invalid response' });
        };
        const script = document.createElement('script');
        const query = new URLSearchParams(Object.assign({ action, callback: callbackName }, params));
        query.append('t', Date.now());
        script.src = `${WEB_APP_URL}?${query.toString()}`;
        script.onload = function() { document.body.removeChild(script); };
        script.onerror = function() {
            delete window[callbackName];
            reject(new Error('JSONP request failed'));
        };
        document.body.appendChild(script);
    });
}

async function fetchPosts() {
    const list = document.getElementById('posts-list');
    if (!list) return;
    try {
        const res = await fetch(`${WEB_APP_URL}?action=getPosts`);
        masterPostsList = await res.json();
        renderPostSlice();
    } catch (err) {
        console.error('fetchPosts error', err);
        list.innerHTML = '<p style="color:red;">പോസ്റ്റുകൾ ലോഡ് ചെയ്യാൻ സാധിച്ചില്ല.</p>';
    }
}

function submitPost(data) {
    return new Promise((resolve, reject) => {
        const callbackName = 'handlePostSubmit_' + Date.now();
        window[callbackName] = function(result) {
            delete window[callbackName];
            resolve(result || { status: 'error', message: 'Invalid response' });
        };
        const script = document.createElement('script');
        const params = new URLSearchParams({
            action: 'addPost',
            callback: callbackName,
            postId: data.postId,
            userName: data.userName,
            title: data.title,
            content: data.content,
            t: Date.now()
        });
        script.src = `${WEB_APP_URL}?${params.toString()}`;
        script.onload = function() { document.body.removeChild(script); };
        script.onerror = function(err) {
            delete window[callbackName];
            reject(new Error('JSONP script load failed'));
        };
        document.body.appendChild(script);
    });
}

// ==========================================
// 7. വിൻഡോ റൺ ലോജിക്
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    checkPageSecurity();
    try { loadGlobalMenu(); } catch (e) { console.error(e); }
    try { initHeroSlider(); } catch (e) { console.error(e); }
    try { fixStaticPlaceholderImages(); } catch (e) { console.error(e); }
    try { fetchLibraryBooks(); } catch (e) { console.error(e); }
    try { initBookingForm(); } catch (e) { console.error(e); }
    try { loadHomeDynamicData(); } catch (e) { console.error(e); }
    
    // 📸 ഗാലറി റൺ ലോജിക്
    //try { loadGallery(); } catch (e) { console.error(e); }
    
    // 📝 പോസ്റ്റ് റൺ ലോജിക്
    try { fetchPosts(); } catch (e) { console.error(e); }

    // 📤 ഗാലറി അപ്‌ലോഡ് ഹാൻഡ്‌ലർ
    const galleryForm = document.getElementById('galleryUploadForm');
    if (galleryForm) {
        galleryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (!localStorage.getItem('loggedInUser')) {
                alert('ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യാൻ ദയവായി ആദ്യം ലോഗിൻ ചെയ്യുക!');
                window.location.href = 'auth.html';
                return;
            }

            const btn = e.target.querySelector('button');
            const fileInput = document.getElementById('photoFile').files[0];
            if (!fileInput) return;

            btn.innerText = "അപ്‌ലോഡ് ചെയ്യുന്നു..."; 
            btn.disabled = true;

            const reader = new FileReader();
            reader.readAsDataURL(fileInput);
            reader.onload = async function() {
                const base64Data = reader.result.split(',')[1];
                const payload = {
                    action: 'upload',
                    userName: localStorage.getItem('loggedInUser'),
                    caption: document.getElementById('photoCaption').value,
                    imageBytes: base64Data,
                    mimeType: fileInput.type,
                    fileName: fileInput.name
                };

                try {
                    const response = await fetch(WEB_APP_URL, { 
                        method: 'POST',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify(payload) 
                    });
                    const result = await response.json();
                    if (result.status === "success") {
                        alert("നിങ്ങളുടെ ചിത്രം വിജയകരമായി ഗാലറിയിൽ അപ്‌ലോഡ് ചെയ്തു!");
                        galleryForm.reset();
                        loadGallery(); 
                    } else {
                        alert("Error: " + result.message);
                    }
                } catch(err) {
                    alert("അപ്‌ലോഡ് പ്രോസസ്സ് പൂർത്തിയായി! പേജ് റീലോഡ് ചെയ്തു നോക്കുക.");
                    galleryForm.reset();
                    setTimeout(() => { loadGallery(); }, 2000);
                } finally {
                    btn.innerText = "അപ്‌ലോഡ് ചെയ്യുക"; 
                    btn.disabled = false;
                }
            };
        });
    }

    // 📬 പോസ്റ്റ് ഫോം ഹാൻഡ്‌ലർ
    const postForm = document.getElementById('post-entry-form');
    if (postForm) {
        postForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearPostStatus();
            const title = document.getElementById('post-title').value.trim();
            const content = document.getElementById('post-content').value.trim();
            const userName = localStorage.getItem('loggedInUser');
            
            if (!userName) {
                setPostStatus('പോസ്റ്റ് ചെയ്യുന്നതിനായി ദയവായി ആദ്യം ലോഗിൻ ചെയ്യുക.', 'error');
                return;
            }
            if (!title || !content) {
                setPostStatus('ദയവായി തലക്കെട്ടും വിവരണവും നൽകുക.', 'error');
                return;
            }
            
            const payload = {
                action: 'addPost',
                postId: 'POST-' + Date.now(),
                userName: userName,
                title: title,
                content: content
            };
            
            try {
                const result = await submitPost(payload);
                if (result.status === 'success') {
                    setPostStatus('നിങ്ങളുടെ പോസ്റ്റ് വിജയകരമായി ചേർത്തു.', 'success');
                    postForm.reset();
                    fetchPosts();
                } else {
                    setPostStatus(result.message || 'പോസ്റ്റ് സേവ് ചെയ്യാൻ പരാജയം.', 'error');
                }
            } catch (err) {
                console.error('submitPost error', err);
                setPostStatus('സർവർയിലേക്ക് പോസ്റ്റ് അയക്കാൻ സാധിച്ചില്ല: ' + err.message, 'error');
            }
        });
    }
});

// ==========================================
// 8. app converted to PWA (Progressive Web App) service worker logic
// ==========================================
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open('navayuga-store').then((cache) => {
            return cache.addAll(['/', '/index.html', '/style.css']);
        })
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});

// ==========================================
// PWA install prompt handler (shows install button)
// ==========================================
(function() {
    try {
        const installButtons = document.querySelectorAll('.app-downloads .app-btn');
        if (installButtons && installButtons.length) {
            installButtons.forEach(btn => {
                if (!btn._pwaHandlerAdded) {
                    btn.addEventListener('click', async function(ev) {
                        ev.preventDefault();
                        const promptEvent = window.deferredPWAInstall;
                        if (promptEvent) {
                            promptEvent.prompt();
                            const choice = await promptEvent.userChoice;
                            if (choice && choice.outcome === 'accepted') {
                                console.log('PWA install accepted');
                            } else {
                                console.log('PWA install dismissed');
                            }
                            window.deferredPWAInstall = null;
                        } else {
                            alert('Install not supported. On iOS use Share → Add to Home Screen.');
                        }
                    });
                    btn._pwaHandlerAdded = true;
                }
            });
        }

        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            window.deferredPWAInstall = e;
        });
    } catch (e) { console.error('PWA install setup error', e); }
})();