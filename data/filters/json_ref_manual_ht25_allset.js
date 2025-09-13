function filterJSONRef( contentFilename ){
        let file = filesWithMetadata[contentFilename]
        if (!file) return

        let contentType = file.contentType
	
	let openingOptions = filesWithMetadata[contentFilename].openingOptions

        if ( contentType.includes("json") && contentFilename.startsWith("references_HT_") && contentFilename.endsWith(".json")) {
                console.log('it is a manual reference JSON file', contentFilename)
		fetch( contentFilename ).then( r => r.json() ).then( json => {
			let filtered = json
			if (openingOptions.ids)
				filtered = filtered.filter( e => openingOptions.ids.includes(e.id) )
			if (openingOptions.doiurl)
				filtered = filtered.filter( e => e.doiurl == openingOptions.doiurl )
			if (openingOptions.doiurls)
				filtered = filtered.filter( e => openingOptions.doiurls.includes( e.doiurl ) )
			if (openingOptions.year)
				filtered = filtered.filter( e => e.year == openingOptions.year )
			if (openingOptions.years)
				filtered = filtered.filter( e => e.year >= openingOptions.years[0] && e.year <= openingOptions.years[1] )
			if (openingOptions.articletype)
				filtered = filtered.filter( e => e.articletype == openingOptions.articletype )
			// letting the user define a filter
				// ideally should be stackable, i.e. have multiple such filters one after the other
			if (openingOptions.customFilter){
				if (openingOptions.operator == "==")
					filtered = filtered.filter( e => e[openingOptions.field] == openingOptions.value )
				// untested
				if (openingOptions.operator == ">=")
					filtered = filtered.filter( e => e[openingOptions.field] >= openingOptions.value )
				if (openingOptions.operator == "<=")
					filtered = filtered.filter( e => e[openingOptions.field] <= openingOptions.value )
				if (openingOptions.operator == "<")
					filtered = filtered.filter( e => e[openingOptions.field] < openingOptions.value )
				if (openingOptions.operator == ">")
					filtered = filtered.filter( e => e[openingOptions.field] > openingOptions.value )
				if (openingOptions.operator == "!=")
					filtered = filtered.filter( e => e[openingOptions.field] != openingOptions.value )
				if (openingOptions.operator == "includes")
					filtered = filtered.filter( e => openingOptions.value.includes(e[openingOptions.field]) )
			}
			// details https://git.benetou.fr/utopiah/spasca-fot-sloan-q3/issues/1#issuecomment-578
			console.log( json, openingOptions, filtered )
			filtered.map( (r, i) => {
				let el = addNewNote( r.articletitle, "0 "+(1.2+i/20)+" -.5" )
				// should be able to specify a parent
				el.id = r.id
				el.classList.add("reference-entry")
				el.data = r
				// could add some new interaction onreleased/onpicked
				el.setAttribute("onpicked", "console.log( selectedElements.at(-1).element.id )")
				// el.setAttribute("onreleased", "console.log( selectedElements.at(-1).element.id )")
				// could also toggle show/hide onreleased in a target area or close enough to something else
					// show what though? all? "quick" layout engine?
				//  shorten abstract
				r.abstract = r.abstract.slice(0,300) // not great for data exploration later on though...
				let fullEl = addNewNote( Object.entries( r )
					.filter( e => e[1] )
					.map( e => e.join(": "))
					.join("\n") , "-.1 "+(1.2+i/20)+" -.5" )
				fullEl.setAttribute("color", "black")
				fullEl.setAttribute("outline-width", "0")
				// filtering out empty values
				fullEl.setAttribute("rotation", "45 0 0")
				fullEl.setAttribute("scale", ".01 .01 .01")
				fullEl.classList.add("reference-entry-card")
				fullEl.data = r
				let backgroundEl = document.createElement("a-box")
				backgroundEl.setAttribute("scale", "10 5 .1")
				backgroundEl.setAttribute("position", "4.5 0 -.1")
				fullEl.appendChild( backgroundEl )

			})
			AFRAME.scenes[0].emit('jsonhtrefloaded', contentFilename)
		})
        }
        applyNextFilter( contentFilename )
}

sequentialFilters.push( filterJSONRef )
