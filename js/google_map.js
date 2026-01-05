
var google;

function init() {
    // Coordinates for Lozells, Birmingham, UK (approximate location)
    var myLatlng = new google.maps.LatLng(52.4994, -1.9034);
    
    var mapOptions = {
        // How zoomed in you want the map to start at (always required)
        zoom: 15,

        // The latitude and longitude to center the map (always required)
        center: myLatlng,

        // How you would like to style the map. 
        scrollwheel: false,
        styles: [{"featureType":"administrative.land_parcel","elementType":"all","stylers":[{"visibility":"off"}]},{"featureType":"landscape.man_made","elementType":"all","stylers":[{"visibility":"off"}]},{"featureType":"poi","elementType":"labels","stylers":[{"visibility":"off"}]},{"featureType":"road","elementType":"labels","stylers":[{"visibility":"simplified"},{"lightness":20}]},{"featureType":"road.highway","elementType":"geometry","stylers":[{"hue":"#f49935"}]},{"featureType":"road.highway","elementType":"labels","stylers":[{"visibility":"simplified"}]},{"featureType":"road.arterial","elementType":"geometry","stylers":[{"hue":"#fad959"}]},{"featureType":"road.arterial","elementType":"labels","stylers":[{"visibility":"off"}]},{"featureType":"road.local","elementType":"geometry","stylers":[{"visibility":"simplified"}]},{"featureType":"road.local","elementType":"labels","stylers":[{"visibility":"simplified"}]},{"featureType":"transit","elementType":"all","stylers":[{"visibility":"off"}]},{"featureType":"water","elementType":"all","stylers":[{"hue":"#a1cdfc"},{"saturation":30},{"lightness":49}]}]
    };

    // Get the HTML DOM element that will contain your map 
    // We are using a div with id="map" seen below in the <body>
    var mapElement = document.getElementById('map');

    // Create the Google Map using out element and options defined above
    var map = new google.maps.Map(mapElement, mapOptions);
    
    // Address to geocode
    var address = 'Unit 4, 138 Finch Road, Lozells, Birmingham B19 1HN, UK';

    // Use Geocoder service to get precise coordinates
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'address': address }, function(results, status) {
        if (status === 'OK') {
            var location = results[0].geometry.location;
            // Center the map on the geocoded location
            map.setCenter(location);
            
            // Add marker at the location
            var marker = new google.maps.Marker({
                position: location,
                map: map,
                title: 'Ivory Hall',
                icon: 'images/loc.png'
            });
            
            // Optional: Add info window
            var infoWindow = new google.maps.InfoWindow({
                content: '<div style="padding: 10px;"><strong>Ivory Hall</strong><br>Unit 4, 138 Finch Road<br>Lozells, Birmingham B19 1HN</div>'
            });
            
            marker.addListener('click', function() {
                infoWindow.open(map, marker);
            });
        } else {
            // If geocoding fails, use the default coordinates and add marker
            var marker = new google.maps.Marker({
                position: myLatlng,
                map: map,
                title: 'Ivory Hall',
                icon: 'images/loc.png'
            });
        }
    });
}
google.maps.event.addDomListener(window, 'load', init);