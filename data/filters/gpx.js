function filterTemplateExample( contentFilename ){
        let file = filesWithMetadata[contentFilename]
        if (!file) return
	// can be removed for URLs as those are not with metadata

        let contentType = file.contentType

	// mereology option
	let openingOptions = filesWithMetadata[contentFilename].openingOptions
	// can be used via e.g. showFile("https://fabien.benetou.fr/?action=source",{ mereology:"whole"})

	// filtering, only applying what's next to a certain content type and/or with filename filtering with .startsWith() .endsWith() .includes() or regex
        if ( contentFilename.endsWith(".gpx") ) {
                console.log('it is a GPX unpacked file', contentFilename)

		/*
		// example of zip support
		fetch( contentFilename ).then( r => r.blob(r) ).then( file => zip.loadAsync(file) ).then( f => {
			console.log(f.files)
			let filenameFromZip = Object.entries( f.files ).filter( i => i[0].includes("partialfilename.ext") ).map( i => i[0] )[0]
			f.files[filenameFromZip].async("string").then( dyn_content => {
				json = JSON.parse( dyn_content )
			})
		})
		*/

                fetch( contentFilename )
                        .then(response => response.text())
                        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
                        .then(data => {
                                // console.log(data)
				window.gpx = data

				let trail = Array.from( gpx.querySelectorAll("trkpt") ).map( p => {
					return {ele: Number(p.querySelector("ele").innerHTML), lat: Number(p.getAttribute("lat")), lon: Number(p.getAttribute("lon")) } 
				} )

				let max = {ele:0,lat:0,lon:0}
				let min = {ele:10000,lat:1000,lon:1000}
				trail.map( p => {
						if ( p.ele > max.ele) max.ele = p.ele
						if ( p.lat > max.lat) max.lat = p.lat
						if ( p.lon > max.lon) max.lon = p.lon

						if ( p.ele < min.ele) min.ele = p.ele
						if ( p.lat < min.lat) min.lat = p.lat
						if ( p.lon < min.lon) min.lon = p.lon
				} )

				const scales = {ele:1/100, lat:500, lon:500}
				const offset = {ele:0, lat:-4, lon:-18}
				// could also manually offset...

				let rescaled = trail.map( p => { return { ele: (p.ele-min.ele) * scales.ele, lat: (p.lat-min.lat) * scales.lat, lon: (p.lon-min.lon) * scales.lon, } })
				
				rescaled.map( p => {
				//rescaled.slice(0,1000).map( p => { // to test on just part of the trail

					let sphereEl = document.createElement("a-sphere")
					sphereEl.setAttribute("radius", ".02")
					sphereEl.setAttribute("wireframe", "true")
					sphereEl.setAttribute("segments-height", 8)
					sphereEl.setAttribute("segments-width", 8)
					sphereEl.setAttribute("position", (p.lat+offset.lat) + " " + (p.ele+offset.ele) + " " + (p.lon+offset.lon) )
					AFRAME.scenes[0].appendChild( sphereEl )

				})

                                AFRAME.scenes[0].emit('tinkerboxxmlloaded', contentFilename)
                                // to use the event consider :
                                //AFRAME.scenes[0].addEventListener("visualmetajsonloaded", e => console.log(e))
                        });


	}
        applyNextFilter( contentFilename )
	// can stop here or move on to the next filter that might or not be applied
}
sequentialFilters.push( filterTemplateExample )
// adding this to the list of filters to go through, order matters
	// typically one would be generic filters first then more specific ones after
