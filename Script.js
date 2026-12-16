
const WHATSAPP_NUMBER = "251914546400";

/**
 * @typedef {Object} Property
 * @property {string} id
 * @property {string} name
 * @property {string} type
 * @property {string} status
 * @property {number} price
 * @property {string} location
 * @property {number} bedrooms
 * @property {number} bathrooms
 * @property {number} area
 * @property {string} image
 * @property {string[]} gallery
 */

/** @type {Property[]} */
const properties = [
    {
        id: "house1",
        name: "Modern Family House",
        type: "house",
        status: "sale",
        price: 8500000,
        location: "Addis Ababa",
        bedrooms: 3,
        bathrooms: 2,
        area: 180,
        image: "images/house1.jpg",
        gallery: [
            "images/house1.jpg",
            "images/kitchens.jpg",
            "images/bedrooms.jpg",
            "images/gardens.jpg"
        ]
    },
    {
        id: "house2",
        name: "Contemporary House",
        type: "house",
        status: "sale",
        price: 6500000,
        location: "Mekelle",
        bedrooms: 3,
        bathrooms: 2,
        area: 160,
        image: "images/house2.jpg",
        gallery: [
            "images/house2.jpg",
            "images/kitchens.jpg",
            "images/bathrooms.jpg"
        ]
    },
    {
        id: "villa1",
        name: "Luxury Villa",
        type: "villa",
        status: "sale",
        price: 15000000,
        location: "Addis Ababa",
        bedrooms: 4,
        bathrooms: 3,
        area: 300,
        image: "images/villa2.jpg",
        gallery: [
            "images/villa2.jpg",
            "images/kitchens.jpg",
            "images/bedrooms.jpg",
            "images/bathrooms.jpg",
            "images/gardens.jpg"
        ]
    },
    {
        id: "apartment1",
        name: "Modern Apartment",
        type: "apartment",
        status: "rent",
        price: 45000,
        location: "Mekelle",
        bedrooms: 2,
        bathrooms: 1,
        area: 95,
        image: "images/apartments2.jpg",
        gallery: [
            "images/apartments2.jpg",
            "images/kitchens.jpg",
            "images/bedrooms.jpg",
            "images/bathrooms.jpg"
        ]
    }
];

// Format Ethiopian Birr prices

/**
 * @param {number} price
 * @returns {string}
 */
const formatPrice = price =>
    new Intl.NumberFormat("en-ET", {
        style: "currency",
        currency: "ETB",
        maximumFractionDigits: 0
    }).format(price);

// Property card

/**
 * @param {Property} property
 * @returns {string}
 */
function propertyCard(property) {
    return `
        <article class="property-card">

            <div class="property-image">
                <img src="${property.image}"
                     alt="${property.name}"
                     loading="lazy">

                <span class="property-status ${property.status}">
                    For ${property.status}
                </span>
            </div>

            <div class="property-content">

                <p class="property-location">
                    <span>📍</span> ${property.location}
                </p>

                <h3>${property.name}</h3>

                <div class="property-features">
                    <span>🛏 ${property.bedrooms} Beds</span>
                    <span>🛁 ${property.bathrooms} Baths</span>
                    <span>📐 ${property.area} m²</span>
                </div>

                <div class="property-card-bottom">
                    <div>
                        <small>Price</small>
                        <p class="price">${formatPrice(property.price)}</p>
                    </div>

                    <a class="btn"
                       href="property.html?id=${property.id}">
                       View Details →
                    </a>
                </div>

            </div>
        </article>
    `;
}

// Homepage featured properties

const featured = document.getElementById("featured-properties");

if (featured) {
    featured.innerHTML = properties
        .slice(0, 3)
        .map(propertyCard)
        .join("");
}

// All properties and search filters

const allProperties = document.getElementById("all-properties");

if (allProperties) {

    const search = document.getElementById("property-search");
    const status = document.getElementById("property-status");
    const type = document.getElementById("property-type");
    const minPrice = document.getElementById("min-price");
    const maxPrice = document.getElementById("max-price");

    const resultsCount = document.getElementById("results-count");
    const noProperties = document.getElementById("no-properties");

    function filterProperties() {

        const term = search.value.trim().toLowerCase();

        const filtered = properties.filter(property => {

            return (
                (
                    property.name.toLowerCase().includes(term) ||
                    property.location.toLowerCase().includes(term)
                ) &&
                (!status.value || property.status === status.value) &&
                (!type.value || property.type === type.value) &&
                (!minPrice.value ||
                    property.price >= Number(minPrice.value)) &&
                (!maxPrice.value ||
                    property.price <= Number(maxPrice.value))
            );
        });

        allProperties.innerHTML = filtered
            .map(propertyCard)
            .join("");

        resultsCount.textContent =
            `${filtered.length} properties found`;

        noProperties.hidden = filtered.length !== 0;
    }

    document.getElementById("filter-button")
        .addEventListener("click", filterProperties);

    document.getElementById("reset-filters")
        .addEventListener("click", () => {

            search.value = "";
            status.value = "";
            type.value = "";
            minPrice.value = "";
            maxPrice.value = "";

            filterProperties();
        });

    search.addEventListener("input", filterProperties);

    filterProperties();
}

// Individual property details

const details = document.getElementById("property-details");

if (details) {

    const id = new URLSearchParams(
        window.location.search
    ).get("id");

    const property = properties.find(
        item => item.id === id
    );

    if (!property) {

        details.innerHTML = `
            <div class="not-found">
                <h2>Property Not Found</h2>
                <p>The property you are looking for is unavailable.</p>
                <a href="properties.html" class="btn">
                    Browse Properties
                </a>
            </div>
        `;

    } else {

        details.innerHTML = `

            <div class="detail-layout">

                <div class="detail-photos">

                    <img class="detail-main-image"
                         id="main-gallery-image"
                         src="${property.image}"
                         alt="${property.name}">

                    <div class="detail-gallery">
                        ${property.gallery.map(image => `
                            <img src="${image}"
                                 alt="${property.name}"
                                 data-gallery-image="${image}"
                                 loading="lazy">
                        `).join("")}
                    </div>

                </div>

                <div class="detail-info">

                    <span class="property-status ${property.status}">
                        For ${property.status}
                    </span>

                    <h2>${property.name}</h2>

                    <p class="property-location">
                        📍 ${property.location}
                    </p>

                    <h3 class="detail-price">
                        ${formatPrice(property.price)}
                    </h3>

                    <div class="detail-features">
                        <div>
                            <strong>${property.bedrooms}</strong>
                            <span>Bedrooms</span>
                        </div>

                        <div>
                            <strong>${property.bathrooms}</strong>
                            <span>Bathrooms</span>
                        </div>

                        <div>
                            <strong>${property.area} m²</strong>
                            <span>Area</span>
                        </div>
                    </div>

                    <p><strong>Property type:</strong>
                        ${property.type}</p>

                    <p><strong>Availability:</strong>
                        ${property.status}</p>

                    <a href="#"
                       class="btn whatsapp-detail"
                       data-whatsapp>
                       Contact on WhatsApp
                    </a>

                </div>

            </div>
        `;
    }
}

// Gallery thumbnail clicks

document.addEventListener("click", event => {

    if (!(event.target instanceof Element)) return;

    const thumbnail = event.target.closest(
        "[data-gallery-image]"
    );

    if (thumbnail) {

        const mainImage = document.getElementById(
            "main-gallery-image"
        );

        if (mainImage) {
            mainImage.src = thumbnail.dataset.galleryImage;
        }
    }
});

// WhatsApp contact

/**
 * @param {string} message
 */
function openWhatsApp(message) {

    const url =
        "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

document.addEventListener("click", event => {

    if (!(event.target instanceof Element)) return;

    const link = event.target.closest("[data-whatsapp]");

    if (link) {

        event.preventDefault();

        const id = new URLSearchParams(
            window.location.search
        ).get("id");

        const property = properties.find(
            item => item.id === id
        );

        const message = property
            ? `Hello, I am interested in ${property.name} in ${property.location}. Please provide more information.`
            : "Hello, I am interested in your real estate services.";

        openWhatsApp(message);
    }
});

// Contact form

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;

        const fullMessage =
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Subject: ${subject}\n` +
            `Message: ${message}`;

        openWhatsApp(fullMessage);
    });
}

// Automatic footer year

document.querySelectorAll("#year").forEach(element => {
    element.textContent = new Date().getFullYear();
});

// Mobile navigation

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.querySelector(".header nav");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        navigation.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            navigation.classList.contains("active")
        );
    });
}
