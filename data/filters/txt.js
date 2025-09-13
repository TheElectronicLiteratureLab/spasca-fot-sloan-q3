function filterTextModifications( contentFilename ){

        let idFromFilename = contentFilename.replaceAll('.','') // has to remove from proper CSS ID

        let file = filesWithMetadata[contentFilename]
        if (!file) return

	let openingOptions = filesWithMetadata[contentFilename].openingOptions


        let contentType = file.contentType

        if ( contentType.includes("text") && contentFilename.endsWith(".txt")) {
		fetch( contentFilename ).then( r => r.text() ).then( txt => {
			console.log (openingOptions.maximumlength)
			if (openingOptions.maximumlength)
				txt = txt.substr(0,openingOptions.maximumlength)
			let el = addNewNote( txt )
			el.id = idFromFilename
		})
        }
        applyNextFilter( contentFilename )
}

sequentialFilters.push( filterTextModifications )
