function filterSavedRSS( contentFilename ){
// for example in bounded volume
	// see how to load an XML document in JS
	// limit to useful values for our context (e.g. title and date)
		// cf DOM parser

        let file = filesWithMetadata[contentFilename]
        if (!file) return
	// can be removed for URLs as those are not with metadata

        let contentType = file.contentType

	// mereology option
	let openingOptions = filesWithMetadata[contentFilename].openingOptions
	// can be used via e.g. showFile("https://fabien.benetou.fr/?action=source",{ mereology:"whole"})

	// filtering, only applying what's next to a certain content type and/or with filename filtering with .startsWith() .endsWith() .includes() or regex
        if ( contentType.includes("xml") && contentFilename.includes(".rss") ) {
                console.log('it is a rss saved file', contentFilename)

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

		fetch( contentFilename ).then( r => r.text() ).then( txt => {
			const rootEl = document.createElement("a-entity")
			rootEl.id = filesWithMetadata[contentFilename].idFromFilename
			rootEl.elements = []

			const parser = new DOMParser()
			const doc = parser.parseFromString( txt, "application/xml" )
			const titles = Array.from( doc.querySelectorAll( 'title' )
				).map( el => el.innerHTML )
				//).map( el => el.innerText )
			titles.map( (t,i) => {
				let el = addNewNote(t, "0 "+(1+i/10)+" -.8" ) 
				// should change parent to rootEl
					// addNewNote shouldn't force parent on scene
				rootEl.elements.push( el )
				el.classList.add( "rss-element" )
			})

			rootEl.test = _ => console.log( 'test' )
			// function that can then be called on the created element later on
			// e.g. filesWithMetadata["https://companion.benetou.fr/saved/pdfxml/3209542.3209570.xml"].filteredEl.nextPage('ok')
			AFRAME.scenes[0].appendChild(rootEl)

			AFRAME.scenes[0].emit('savedrssloaded', contentFilename)
			// to use the event consider :
			//AFRAME.scenes[0].addEventListener("templateexampleloaded", e => console.log(e))

		} ); 
	}
        applyNextFilter( contentFilename )
	// can stop here or move on to the next filter that might or not be applied
}
sequentialFilters.push( filterSavedRSS )
// adding this to the list of filters to go through, order matters
	// typically one would be generic filters first then more specific ones after
