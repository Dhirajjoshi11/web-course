
const filterButtons = document.querySelectorAll('[data-filter]');

for (const button of filterButtons) {
    button.addEventListener('click', () => {
        for (const other of filterButtons) {
            other.setAttribute(
                'aria-pressed',
                String(other === button)
            );
        }

        const filter = button.dataset.filter;
        const cards = document.querySelectorAll('.menu-grid li');

        for (const card of cards) {
            const category = card.dataset.category;
            const isVegan = card.dataset.vegan === 'true';

            if (filter === 'all') {
                card.hidden = false;
            } else if (filter === 'vegan') {
                card.hidden = !isVegan;
            } else {
                card.hidden = category !== filter;
            }
        }

        const sections = document.querySelectorAll('.menu-section');

        for (const section of sections) {
            section.hidden = false;
        }

        const visibleCards = document.querySelectorAll(
            '.menu-grid li:not([hidden])'
        );

        const menuStatus = document.querySelector('#menu-status');

        menuStatus.textContent =
            `Showing ${visibleCards.length} of ${cards.length} menu items.`;
    });
}
function showError(field, message) {
    document.querySelector(`#${field.id}-error`)
        .textContent = message;

    field.setAttribute('aria-invalid', 'true');
}

function clearError(field) {
    document.querySelector(`#${field.id}-error`)
        .textContent = '';

    field.removeAttribute('aria-invalid');
}
function messageFor(field) {
    const validity = field.validity;
    const label = field.labels[0].textContent;

    if (validity.valueMissing) {
        return `${label} is required.`;
    }

    if (validity.typeMismatch) {
        return `Please enter a valid ${label.toLowerCase()}.`;
    }

    return `Please check your ${label.toLowerCase()}.`;
}

const cakeRequestForm = document.querySelector('#cake-request-form');
if (cakeRequestForm) {
    cakeRequestForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const formStatus = document.querySelector('#form-status');

        let firstInvalid = null;
        const fields = cakeRequestForm.querySelectorAll('[required]');

        for (const field of fields) {
            if (field.validity.valid) {
                clearError(field);
            } else {
                showError(field, messageFor(field));
                firstInvalid ??= field;
            }
        }
        if (firstInvalid) {
            formStatus.textContent = 'Please correct the errors in the form.';
            firstInvalid.focus();
            return;
        }

        formStatus.textContent = 'Request is ready.';
    });
    cakeRequestForm.addEventListener('input', (event) => {
        const field = event.target;

        if (
            field.getAttribute('aria-invalid') === 'true' &&
            field.validity.valid
        ) {
            clearError(field);
        }

        // Save the form draft in the browser
        const formData = Object.fromEntries(
            new FormData(cakeRequestForm)
        );

        localStorage.setItem(
            'cake-request-draft',
            JSON.stringify(formData)
        );
    });
    const savedDraft = localStorage.getItem('cake-request-draft');

    if (savedDraft) {
        const formData = JSON.parse(savedDraft);

        for (const [name, value] of Object.entries(formData)) {
            const field = cakeRequestForm.elements[name];

            if (field) {
                if (field.type === 'checkbox') {
                    field.checked = value === 'on';
                } else {
                    field.value = value;
                }
            }
        }
    }
}

// E4: API settings
const API_BASE = 'https://vectorsigma.org/briefer/api/v1';
const CUSTOMER_NUMBER = 7;

// Wait before trying again
function wait(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

// Fetch JSON and retry HTTP 429 responses
async function getJSON(url, tries = 3) {
    for (let attempt = 1; attempt <= tries; attempt++) {
        const response = await fetch(url);

        if (response.status === 429 && attempt < tries) {
            const seconds = Number(response.headers.get('Retry-After')) || 3;

            await wait(seconds * 1000);
            continue;
        }

        if (!response.ok) {
            const error = new Error(`HTTP ${response.status}`);
            error.status = response.status;
            throw error;
        }

        return await response.json();
    }
}

// Load customer information on the homepage
async function loadCustomerDetails() {
    const addressElement = document.querySelector('#cafe-address');
    const contactElement = document.querySelector('#cafe-contact');
    const hoursElement = document.querySelector('#opening-hours');

    // If none of the elements are present, we don't need to fetch customer details
    if (!addressElement && !contactElement && !hoursElement) {
        return;
    }

    const url = new URL(`${API_BASE}/customer`);
    url.searchParams.set('customer', CUSTOMER_NUMBER);

    try {
        const customer = await getJSON(url);

        if (addressElement) {
            addressElement.textContent =
                customer.address ?? 'Address information unavailable';
        }

        if (contactElement) {
            contactElement.textContent =
                customer.contact
                    ? `Contact: ${customer.contact}`
                    : 'Contact information unavailable';
        }

        hoursElement.replaceChildren();

        if (!customer.hours || customer.hours.length === 0) {
            const row = document.createElement('tr');
            const cell = document.createElement('td');

            cell.colSpan = 2;
            cell.textContent = 'Opening hours are unavailable.';

            row.append(cell);
            hoursElement.append(row);
            return;
        }

        for (const day of customer.hours) {
            const row = document.createElement('tr');
            const dayCell = document.createElement('th');
            const hoursCell = document.createElement('td');

            dayCell.scope = 'row';
            dayCell.textContent = day.days ?? 'Other days';

            if (day.note) {
                hoursCell.textContent = day.note;
            } else if (day.open && day.close) {
                hoursCell.textContent = `${day.open} – ${day.close}`;
            } else {
                hoursCell.textContent = 'Hours unavailable';
            }

            row.append(dayCell, hoursCell);
            hoursElement.append(row);
        }

    } catch (error) {
        if (addressElement) {
            addressElement.textContent = 'Could not load café information.';
        }

        if (contactElement) {
            contactElement.textContent = 'Please try again later.';
        }

        hoursElement.replaceChildren();

        const row = document.createElement('tr');
        const cell = document.createElement('td');

        cell.colSpan = 2;
        cell.textContent = 'Opening hours could not be loaded.';

        row.append(cell);
        hoursElement.append(row);

        console.error('Customer API error:', error);
    }
}

loadCustomerDetails();
const menuList = document.querySelector('#menu-list');
const showMoreButton = document.querySelector('#show-more');

let nextMenuCursor = null;
let loadedMenuCount = 0;
let totalMenuCount = 0;
let isLoadingMenu = false;
function getMenuCategory(category) {
    if (category === 'pastry' || category === 'cake') {
        return 'sweet';
    }

    if (category === 'savoury' || category === 'bread') {
        return 'fresh';
    }

    return 'other';
}
function createMenuItem(item) {
    const card = document.createElement('li');

    const category = getMenuCategory(item.category);

    card.dataset.category = category;
    card.dataset.vegan = String(item.vegan === true);

    const name = document.createElement('strong');
    name.textContent = item.name ?? 'Unnamed product';

    const price = document.createElement('span');
    price.className = 'price';

    if (item.price == null) {
        price.textContent = 'Ask at the counter';
    } else {
        price.textContent = Number(item.price).toLocaleString(
            'fi-FI',
            { style: 'currency', currency: 'EUR' }
        );
    }

    const productInfo = document.createElement('p');
    productInfo.append(name, ' – ', price);

    const allergens = document.createElement('p');
    allergens.textContent = 'Allergens: ';

    if (Array.isArray(item.allergens)) {
        allergens.textContent += item.allergens.length > 0
            ? item.allergens.join(', ')
            : 'No allergens listed';
    } else {
        allergens.textContent += 'Information unavailable';
    }

    card.append(productInfo, allergens);

    if (item.vegan === true) {
        const veganLabel = document.createElement('p');
        veganLabel.textContent = 'Vegan';
        card.append(veganLabel);
    }

    return card;
}

function applyMenuFilter() {
    if (!menuList) return;

    const selectedButton = document.querySelector(
        '[data-filter][aria-pressed="true"]'
    );

    const filter = selectedButton?.dataset.filter ?? 'all';
    const cards = menuList.querySelectorAll('li');

    for (const card of cards) {
        const category = card.dataset.category;
        const isVegan = card.dataset.vegan === 'true';

        if (filter === 'all') {
            card.hidden = false;
        } else if (filter === 'vegan') {
            card.hidden = !isVegan;
        } else {
            card.hidden = category !== filter;
        }
    }

    const visibleCards = menuList.querySelectorAll(
        'li:not([hidden])'
    );

    const menuStatus = document.querySelector('#menu-status');

    menuStatus.textContent =
        `Showing ${visibleCards.length} of ${loadedMenuCount} loaded menu items (${totalMenuCount} total).`;
}

// Load one page of menu products
async function loadMenuPage(cursor = null) {
    if (!menuList || isLoadingMenu) return;

    isLoadingMenu = true;
    menuList.setAttribute('aria-busy', 'true');

    const menuStatus = document.querySelector('#menu-status');

    if (cursor === null) {
        menuStatus.textContent = 'Loading menu...';
    } else {
        menuStatus.textContent = 'Loading more products...';
    }

    showMoreButton.disabled = true;

    try {
        const url = new URL(`${API_BASE}/items`);

        url.searchParams.set('customer', CUSTOMER_NUMBER);

        if (cursor !== null) {
            url.searchParams.set('cursor', cursor);
        }

        const data = await getJSON(url);

        if (!Array.isArray(data.items)) {
            throw new Error('Invalid menu data received.');
        }

        if (cursor === null) {
            menuList.replaceChildren();
            loadedMenuCount = 0;
        }

        if (data.total != null) {
            totalMenuCount = data.total;
        } else {
            totalMenuCount = loadedMenuCount + data.items.length;
        }

        if (data.items.length === 0 && loadedMenuCount === 0) {
            menuStatus.textContent = 'The menu is empty right now.';
            nextMenuCursor = null;
            showMoreButton.hidden = true;
            return;
        }

        for (const item of data.items) {
            menuList.append(createMenuItem(item));
            loadedMenuCount++;
        }

        nextMenuCursor = data.next ?? null;

        showMoreButton.hidden = nextMenuCursor === null;

        applyMenuFilter();

    } catch (error) {
        console.error('Menu API error:', error);

        if (loadedMenuCount === 0) {
            menuStatus.textContent =
                'The menu could not be loaded. Please try again later.';
        } else {
            menuStatus.textContent =
                'More products could not be loaded. Please try again.';
        }

        showMoreButton.hidden = nextMenuCursor === null;

    } finally {
        isLoadingMenu = false;
        menuList.removeAttribute('aria-busy');
        showMoreButton.disabled = false;
    }
}

// Show more products when clicked
if (showMoreButton) {
    showMoreButton.addEventListener('click', () => {
        if (nextMenuCursor !== null) {
            loadMenuPage(nextMenuCursor);
        }
    });
}

if (menuList) {
    loadMenuPage();
}

async function loadCampaign() {
    const promo = document.querySelector('#promo');
    if (!promo) return;

    try {
        const url = `${API_BASE}/promo?customer=${CUSTOMER_NUMBER}`;
        const campaign = await getJSON(url);
        promo.dataset.id = campaign.id;
        const title = document.querySelector('#promo-title');

        if (campaign.title) {
            title.textContent = campaign.title;
        } else {
            title.remove();
        }

        document.querySelector('#promo-text').textContent =
            campaign.text ?? '';

        const button = document.querySelector('#promo-button');
        const code = document.querySelector('#promo-code');
        const storageKey = `promo-revealed-${campaign.id}`;

        function revealCode() {
            code.textContent = campaign.code;
            promo.dataset.revealed = 'true';
            button.remove();
            localStorage.setItem(storageKey, 'true');
        }

        if (localStorage.getItem(storageKey) === 'true') {
            revealCode();
        } else {
            promo.dataset.revealed = 'false';
            button.addEventListener('click', revealCode);
        }

    } catch (error) {
        promo.remove();
        console.error('Campaign API error:', error);
    }
}

loadCampaign();
