function filterPkpass( contentFilename ){
        let file = filesWithMetadata[contentFilename]
        if (!file) return
	// can be removed for URLs as those are not with metadata

        let contentType = file.contentType

	// mereology option
	let openingOptions = filesWithMetadata[contentFilename].openingOptions
	// can be used via e.g. showFile("https://fabien.benetou.fr/?action=source",{ mereology:"whole"})

	// filtering, only applying what's next to a certain content type and/or with filename filtering with .startsWith() .endsWith() .includes() or regex
        if ( contentType.includes("pkpass") && contentFilename.includes(".pkpass") ) {
                console.log('it is a PKPass packed file', contentFilename)

		const rootEl = document.createElement("a-entity")
		AFRAME.scenes[0].appendChild(rootEl)
		fetch( contentFilename ).then( r => r.blob(r) ).then( file => zip.loadAsync(file) ).then( f => {
			// console.log(f.files)
			let filenameFromZip = Object.entries( f.files ).filter( i => i[0].includes("pass.json") ).map( i => i[0] )[0]
			f.files[filenameFromZip].async("string").then( dyn_content => {
				json = JSON.parse( dyn_content )
				let el = addNewNote( json.boardingPass.primaryFields.map( f => f.label ).join(" - ") )
				el.dataSource = json
				AFRAME.scenes[0].emit('pkpassloaded', contentFilename)
			})
		})

	}
        applyNextFilter( contentFilename )
	// can stop here or move on to the next filter that might or not be applied
}
sequentialFilters.push( filterPkpass )
// adding this to the list of filters to go through, order matters
	// typically one would be generic filters first then more specific ones after
