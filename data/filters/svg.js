function filterSVGImage( contentFilename ){
        let file = filesWithMetadata[contentFilename]
        if (!file) return

        let contentType = file.contentType

        if ( contentType.includes("image") && contentFilename.endsWith(".svg")) {
                console.log('it is an SVG image', contentFilename)
		// could also try to parse the SVG itself, for now delegated potentially via event 
		AFRAME.scenes[0].emit('svgloaded', contentFilename)

        }
        applyNextFilter( contentFilename )
}

sequentialFilters.push( filterSVGImage )
