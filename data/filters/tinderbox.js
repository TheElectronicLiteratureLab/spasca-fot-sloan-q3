function filterTemplateExample( contentFilename ){
        let file = filesWithMetadata[contentFilename]
        if (!file) return
	// can be removed for URLs as those are not with metadata

        let contentType = file.contentType

	// mereology option
	let openingOptions = filesWithMetadata[contentFilename].openingOptions
	// can be used via e.g. showFile("https://fabien.benetou.fr/?action=source",{ mereology:"whole"})

	// filtering, only applying what's next to a certain content type and/or with filename filtering with .startsWith() .endsWith() .includes() or regex
        if ( contentFilename.endsWith(".tbx") ) {
                console.log('it is a TinderBox unpacked file', contentFilename)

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
				window.tbx = data
				let example = Array.from( tbx.querySelectorAll("item [Creator='Mark Anderson']") ).slice(0,10)
					.map( tinderItem => Array.from( tinderItem.children ).filter( e => e.outerHTML.includes("Name") ).map( e => e.innerHTML ) )

				let spatialExample = Array.from( tbx.querySelectorAll("item [Creator='Mark Anderson']") ).slice(0,10).map( tinderItem => {
					res = {}
					Array.from( tinderItem.children )
					.map( e => {
					  if (e.outerHTML.includes("Name")) res.name = e.innerHTML
					  if (e.outerHTML.includes("Xpos")) res.x = Number(e.innerHTML)
					  if (e.outerHTML.includes("Ypos")) res.y = Number(e.innerHTML)
					  })

					  return res 
					})
				console.log( example )

                                spatialExample.map( (e,i) =>
					addNewNote( e.name, (e.x/10) + " " + (1+e.y) + " -0.7" )
				)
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
