let el = document.querySelector('.marker')

	mapboxgl.accessToken = maptoken;
    const map = new mapboxgl.Map({
        container: 'map', // container ID
        center: [coordinates[0],coordinates[1]], // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });
  
console.log(coordinates[0],coordinates[1])

const marker = new mapboxgl.Marker(el)
  .setLngLat(coordinates)
  .setPopup(new mapboxgl.Popup({offset: 25}).setHTML(`<h1>${listingLocation}</h1><p>Exact Location provided after booking</p>`))
  .addTo(map)

  
    // const marker1 = new mapboxgl.Marker()
    //     .setLngLat([12.554729, 55.70651])
    //     .addTo(map);

     
        