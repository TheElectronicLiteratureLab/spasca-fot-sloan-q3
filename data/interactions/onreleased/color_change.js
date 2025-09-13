// inspired by http://expressjs.com/en/guide/using-middleware.html

function colorChange( el ){
	if (false) el.setAttribute("color", "lime")
	// could test to filter more, e.g.
		// if ( el.getAttribute("value")?.includes("change my color to red") )
}

sequentialFiltersInteractionOnReleased.push( colorChange )
