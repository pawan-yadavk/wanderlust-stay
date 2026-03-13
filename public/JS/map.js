maptilersdk.config.apiKey = mapToken;


const map = new maptilersdk.Map({
    container: 'map',
    style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${mapToken}`,
    center: listing.geometry.coordinates,
    zoom: 9,
});

const marker = new maptilersdk.Marker({ color: 'red' })
    .setLngLat(listing.geometry.coordinates)
    .setPopup(
        new maptilersdk.Popup().setHTML(
            `<h6>${listing.location}</h6>
            <p>Exact Location will be provided after booking</p>`
        )
    )
    .addTo(map);