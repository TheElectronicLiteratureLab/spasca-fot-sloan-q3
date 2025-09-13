function filterPDFUnpackedXml( contentFilename ){
	const path = "/saved/pdfxml/"
        let file = filesWithMetadata[contentFilename]
	// might have to hijack again
        if (!file) return

        let contentType = file.contentType

        if ( contentType.includes("xml") && contentFilename.includes("pdfxml/") ) {
                console.log('it is a pdf unpacked file', contentFilename)
		pageAsTextViaXML(contentFilename, page=0)
	}

        applyNextFilter( contentFilename )

	function pageAsTextViaXML(src, page=0){
		  const scalingFactor = 1/1000 // used for position of text and images
			// could also use x/y/z offsets
				// probably easier to append to an entity, either empty or used as (white) background
		  const xOffset = 0.1 // changed by rootEl position
		  const yOffset = -1.0
		  const zPos = 0.01
		  let disabledHighlight = true // for testing manipulation
			disabledHighlight=false
			// highlight ball still hidden due to thickness

		fetch( src ).then( r => r.text() ).then( txt => {
		  const rootEl = document.createElement("a-box")
		  file.filteredEl = rootEl

		  // consider show/hide instead, much faster
			// could filter on tktxt.getAttribute("originalpage")
		  rootEl.nextPage = (el) => {
			// if (page == 0) return // what is the maximum page number?
			page++
			// not tested in depth
			  // TODO missing images and breaks highlights
			Array.from( rootEl.querySelectorAll(".highlightabletext") ).map( el => el.remove() )
			Array.from( doc.children[0].children[page].querySelectorAll("text") ).map( (l,n) => {
				let tktxt = addLineToPage(l, rootEl)
			})
			Array.from( rootEl.querySelectorAll(".highlightimagefromxmlitem") ).map( el => el.remove() )
			Array.from( doc.children[0].children[page].querySelectorAll("image") ).map( (l,n) => {
				let el = addImageToPage(l, n, rootEl)
			})

			rootEl.emit('pagechanged', page)
		  }
		  rootEl.previousPage = (el) => {
			if (page == 0) return
			page--
			// not tested in depth
			Array.from( rootEl.querySelectorAll(".highlightabletext") ).map( el => el.remove() )
			Array.from( doc.children[0].children[page].querySelectorAll("text") ).map( (l,n) => {
				let tktxt = addLineToPage(l, rootEl)
			})
			Array.from( rootEl.querySelectorAll(".highlightimagefromxmlitem") ).map( el => el.remove() )
			Array.from( doc.children[0].children[page].querySelectorAll("image") ).map( (l,n) => {
				let el = addImageToPage(l, n, rootEl)
			})
			rootEl.emit('pagechanged', page)
		  }

		  const sheetEl = document.createElement("a-box")
		  sheetEl.setAttribute("width", "1") 
		  sheetEl.setAttribute("height", "1.2")
		  sheetEl.setAttribute("depth", ".01")
		  sheetEl.setAttribute("position", "0.5 -.6 0")
		  rootEl.appendChild(sheetEl)
		  rootEl.setAttribute("width", ".01") 
		  rootEl.setAttribute("height", ".01")
		  rootEl.setAttribute("depth", ".01")
		  rootEl.setAttribute("color", "brown")
			
		  rootEl.setAttribute("target", "") // "hidden" by the highlightable texts as targets
			// can temporarily remove target from .highlightabletext elements
			// alternatively could have a handle, a la lens demo
		  rootEl.setAttribute("position", "-0.5 1.7 -.6") 
		  rootEl.id = "page_from_"+src.replaceAll("https://","").replaceAll("/","_")
		  rootEl.classList.add ( "page_from_pdf" )
		  AFRAME.scenes[0].appendChild(rootEl)

		  const parser = new DOMParser();
		  let doc = parser.parseFromString(txt, "application/xml")

		  Array.from( doc.children[0].children[page].querySelectorAll("text") ).map( (l,n) => {
			let tktxt = addLineToPage(l, rootEl)
		  })

		  Array.from( doc.children[0].children[page].querySelectorAll("image") ).map( (l,n) => {
			let img = addImageToPage(l, n, rootEl)
		  })

		  AFRAME.scenes[0].emit('pdfxmlloaded', contentFilename)
		  // to use the event consider :
		  //AFRAME.scenes[0].addEventListener("visualmetajsonloaded", e => console.log(e))

		} ); 

		function addImageToPage(l, n, rootEl){
			let el = document.createElement("a-box")
			// is position via center of element so should offset it
			el.setAttribute("src", path+l.attributes.src.value);  // somehow set to #transparent... 
			el.setAttribute("width", l.attributes.width.value*scalingFactor); 
			el.setAttribute("height", l.attributes.height.value*scalingFactor); 
			el.setAttribute("depth", .01); 
			el.setAttribute("target", "")
			el.id = "highlightimagefromxml_"+n
			el.classList.add("highlightimagefromxmlitem")
			//el.classList.add("highlightabletext")
			let w = l.attributes.width.value*scalingFactor
			let h = l.attributes.height.value*scalingFactor
			el.setAttribute("position", ""+(w/2+l.attributes.left.value*scalingFactor+xOffset)+" "+ (-h/2+1-l.attributes.top.value*scalingFactor+yOffset)+ " "+zPos)
			el.initialPosition = ""+(w/2+l.attributes.left.value*scalingFactor+xOffset)+" "+ (-h/2+1-l.attributes.top.value*scalingFactor+yOffset)+ " "+zPos
			rootEl.appendChild(el)
			return el
		}

		function addLineToPage(l, rootEl){
			let tktxt = document.createElement("a-troika-text")
			let pos = ""+(l.attributes.left.value*scalingFactor+xOffset) + " " + (1-l.attributes.top.value*scalingFactor+yOffset) + " "+zPos
			let scale = "0.045 0.045 0.045" 
			tktxt.setAttribute("position", pos)
			tktxt.setAttribute("originalposition", pos)
			tktxt.setAttribute("originalpage", page)
			tktxt.setAttribute("font-size", "0.009")
			tktxt.setAttribute("color", "black")
			tktxt.setAttribute("value", l.textContent)
			tktxt.setAttribute("anchor", "left")
			tktxt.classList.add("highlightabletext")
			if (!disabledHighlight) tktxt.setAttribute("target", "")
			//tktxt.setAttribute("onpicked", "console.log(selectedElements.at(-1).element.getAttribute('value'))")
			tktxt.setAttribute("onpicked", "let original = selectedElements.at(-1).element; let el = original.cloneNode(true); original.parentElement.appendChild(el); setTimeout( _ => { el.setAttribute( 'position', original.getAttribute('originalposition') ) ; el.setAttribute('color','grey'); }  );")
				// could try highlighting with color again in here
			// maybe parenting issue...
			// element seems to be somewhere, in the right position, yet not visible
			// should test if problematic while changing page, probably so
			tktxt.setAttribute("onreleased", "let el = selectedElements.at(-1).element; el.setAttribute('color', highlightColor); el.setAttribute('rotation', ''); el.setAttribute('position', el.getAttribute('originalposition') )")
			rootEl.appendChild(tktxt)
			return tktxt
		}
	}

}

sequentialFilters.push( filterPDFUnpackedXml )
