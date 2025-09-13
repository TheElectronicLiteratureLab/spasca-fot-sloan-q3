// testing
	// mobile https://companion.benetou.fr/index.html?username=q3_demo_ht25_annotatedbibliography_spatial&emulatexr=true
	// HMD https://companion.benetou.fr/index.html?username=q3_demo_ht25_annotatedbibliography_spatial

// specifying IDs by URL https://companion.benetou.fr/index.html?username=q3_demo_ht25_annotatedbibliography_spatial&ids=3154184711,%201531052856,%201569268719
let ids = urlParams.get('ids');
if (!ids) ids = '1694952728, 1724963600, 1569268719'

let wristSteps = 0
let wristStepShortcuts = [
	//'jxr AFRAME.scenes[0].querySelector("a-sky").setAttribute("color", "gray"); showFile("references_HT_Conf_Items.json"); wristShortcutNextStep();',
	//'jxr AFRAME.scenes[0].querySelector("a-sky").setAttribute("color", "gray"); showFile("references_manual_v04.json"); wristShortcutNextStep();',
	'jxr AFRAME.scenes[0].querySelector("a-sky").setAttribute("color", "gray"); showFile("references_HT_Conf_Items.json", {ids:[ '+ids+'] }); wristShortcutNextStep();', // using IDs rather than titles
	//'jxr AFRAME.scenes[0].querySelector("a-sky").setAttribute("color", "gray"); showFile("references_HT_Conf_Items.json", {ids:[ 1694952728, 1724963600, 1569268719 ] }); wristShortcutNextStep();', // using IDs rather than titles
	//'jxr AFRAME.scenes[0].querySelector("a-sky").setAttribute("color", "gray"); showFile("references_HT_Conf_Items.json", {ids:[ 3154184711, 1531052856, 1569268719 ] }); wristShortcutNextStep();', // using IDs rather than titles
	'jxr wristShortcutNextStep();',
	// consider AFRAME.scenes[0].exitVR()  to leave after step
	// should hide/delete previous if alraedy there
]

console.warn( wristStepShortcuts )

highlightColor = 'yellow'
let highlights = []

let keyboardAdded = false
const classNameToBeSaved = "tobesaved"
const saveBucketName = "savingDataDemo_q3_annotatedbibliography_spatial_ht25"
let toSave = {}
toSave.highlights = []
toSave.notes = []
const remote_storage_url = urlParams.get('remoteStorageURL');
let savedURL = ''

/* other options 
	showFile("references_HT_Conf_Items.json", {year:2025})
	showFile("references_HT_Conf_Items.json", {year:2024, articletype:"Full paper"})
	showFile("references_HT_Conf_Items.json", {ids:[ 3154184711, 1531052856, 1569268719 ] })
		note that ids could be used to prepare a selection via a mobile browser Web Extension, stack IDs on a JSON file that is then used for filtering
*/

// anchors for steps
	// must still bring the right state

// write on curve idea
	// consider adding new note (with annotation) to start the drawing of a curve made of of points per second
		// jxr startsDroppingPoints
			// ends when 2 points are less than 5cm appart
			// each new point gets linked to the previous one with a line

	// new text and then be dropped nearby the first point and will put characters of that note on points

// transform executeRing() to event, e.g. onthroughring="" that would execute like jxr onreleased/onpicked
if (username && username == "q3_demo_ht25_annotatedbibliography_spatial") {
	setTimeout( _ => {
		AFRAME.scenes[0].querySelector("a-sky").setAttribute("color", "black")
		branding_title.setAttribute("value", "The Future of Text in XR")
		branding_subtitle.setAttribute("value", "by the Future Text Lab Team")
		branding_title.setAttribute("troika-text", "outlineWidth", 0)
		branding_subtitle.setAttribute("troika-text", "outlineWidth", 0)
		// remove material="flatShading: true; blending: additive; emissive: #c061cb
		branding_title.setAttribute("material", "emissive", "white" )
		branding_subtitle.setAttribute("material", "emissive", "white" )
		flatuifeatures.style["background-color"] = "#ccc"
	}, 500 )
	audio.src = "Keyboard_Clicky_8.mp3" // works on desktop on Chromium desktop and Quest Browser at least

	//Steps for Reading and Authoring in XR for the Production of an Annotated Bibliography (AB)

	// TODO
		// what causes performance hit on full page text
			// potential optimizations
				// limit to 2 pages open only
				// when further than e.g. 1m show only image
					// only 4 files to convert
				// should try without interactions first

	// to test on mobile or desktop, without VR HMD
	if (emulatexr && emulatexr=="true"){
		mobileTest()
	}

	cleanSlateUI() // hides a bunch of stuff
	applyToClass("flatuioptions", el => el.style.display = "none" )

	manuscript.setAttribute("visible", false)
	// can flip dominant/non-dominant hand based on wristShortcut/otherWristShortcut
		// currently
			// right hand = wristShortcut
			// left hand = otherWristShortcut
		// could be switched as query parameter
	setTimeout( _ => {
		let exitEl = addNewNote( 'jxr AFRAME.scenes[0].exitVR()' , "0 1.5 1" ) 
		//let exitEl = addNewNote( 'jxr AFRAME.scenes[0].exitVR()' , "0 1.5 1", "0.1 0.1 0.1", "exitnote", "uidemo", "true", "90 180 0")
		exitEl.setAttribute("rotation", "90 180 0")
		exitEl.setAttribute("annotation", "content:exit VR")

		let debugEl = addNewNote( 'jxr saveToRemoteStorage();' , "0 1.3 1" ) 
		debugEl.setAttribute("rotation", "90 180 0")
		debugEl.setAttribute("annotation", "content:saving test")
		// could bind to finger instead, or while exiting VR

		debugEl = addNewNote( 'jxr loadFromRemoteStorage();' , "0 1.1 1" ) 
		debugEl.setAttribute("rotation", "90 180 0")
		debugEl.setAttribute("annotation", "content:loading test")

		wristShortcut = wristStepShortcuts[wristSteps]
		otherWristShortcut = 'jxr AFRAME.scenes[0].exitVR()' // probably risky, might want to active this only after few steps at least
		//otherWristShortcut = 'jxr console.log("unset wrist shortcut")' // probably risky, might want to active this only after few steps at least
			// BUG somehow does the opposite, namely works only before content is loaded 

		AFRAME.scenes[0].addEventListener("exit-vr", e => {
			//AFRAME.scenes[0].querySelector("a-sky").setAttribute("color", "black")
			AFRAME.scenes[0].querySelector("a-sky").setAttribute("color", "gray")
			console.log('exited VR', environment)
			setTimeout( _ => environment.setAttribute("position", "0 -1000 0"), 200 )
			let el = document.createElement("h1")
			el.style = "z-index: 1000; position: fixed; top: 100px; left: 100px; color: #black;"
			document.body.appendChild(el)
			// if content was saved, show resulting URL here, warning that it's been saved too
			// TODO add saveToRemoteStorage() now (untested) with specific unique URL thanks to date
			saveToRemoteStorage()
			let embedURL = '/index.html?username='+username+'&remoteStorageURL='+savedURL
			el.innerHTML = "Thank you for trying our demonstration for HyperText 2025.<br>Please remove the headset."
				+"<br><br><a href="+savedURL+" target=_blank>- Your data as JSON</a>"
				+"<br><br><a href="+embedURL+" target=_blank>- Data within environment</a>"
				+"<br><br>- Database of <a href='/ht25_annotatedbibliography_spatial_json_viewer_example.html' target=_blank>all data saved with search</a>"
			// el.style.color = "#ccc"
			// also https://companion.benetou.fr/index.html?username=q2_most_recent_file&partialfilename=q3_demo_ht25_annotatedbibliography_spatial_savingDataDemo_q3_annotatedbibliography_spatial_ht25_
				// but without dedicated filter for now
					// could redirect to this page with embedURL instead
		})

		let documentsLoaded = 0
		const placeHolders = [
			{position:"  0 1.4 -.7", rotation:"0 0 0"},
			{position:"-.7 1.4 -.3", rotation:"0 45 0"},
			{position:"-.9 1.4 .5", rotation:"0 90 0"},
			//{position:"-.7 1.4  .8", rotation:"0 135 0"},
		]
		// could made visible as wireframe

		AFRAME.scenes[0].addEventListener("pdfxmlloaded", e => {
			openedFiles.push( e.detail )
			let el = document.getElementById("page_from_"+e.detail.replaceAll("/","_"))
			el.setAttribute("onreleased", "if (selectedElements.at(-1).element.getAttribute('position').y<.5) { selectedElements.at(-1).element.setAttribute('visible', false) };")
			// trick to hide
	
			// associate opened document with title and card
			const partialId = e.detail.replace('.xml','').replace(/.*\//,'')
			el.sourceCardEl = Array.from( document.querySelectorAll(".reference-entry-card") ).find( e => e.data.doipdfurl.includes(partialId) )
			el.sourceTitleEl = Array.from( document.querySelectorAll(".reference-entry") ).find( e => e.data.doipdfurl.includes(partialId) )

			let cmdNextEl = addNewNote("jxr document.getElementById('page_from_"+e.detail.replaceAll("/","_")+"').nextPage()", placeHolders[documentsLoaded].position )
			cmdNextEl.setAttribute("annotation", "content: next page")
			//cmdNextEl.setAttribute("annotation", "content: next page ("+el.data.articletitle+")")
			cmdNextEl.setAttribute("rotation", "90 0 0")
			setTimeout( _ => cmdNextEl.object3D.position.y += .1, 200)

			let cmdPreviousEl = addNewNote("jxr document.getElementById('page_from_"+e.detail.replaceAll("/","_")+"').previousPage()", placeHolders[documentsLoaded].position )
			setTimeout( _ => cmdPreviousEl.object3D.position.x -= .2, 200)
			setTimeout( _ => cmdPreviousEl.object3D.position.y += .1, 200)
			cmdPreviousEl.setAttribute("annotation", "content: previous page")
			//cmdPreviousEl.setAttribute("annotation", "content: next page ("+el.data.articletitle+")")
			cmdPreviousEl.setAttribute("rotation", "90 0 0")

			setTimeout( _ => setTextAsHighlightable(), 1000 ); 

			// break highlights, at least the visible lines
				// TODO on nextPage/previousPage
					//remove related lines
					// potentially add back to title

			// to avoid visual overlap and thus performance hit put them on specific position and rotation
			if (documentsLoaded<placeHolders.length) {
				el.setAttribute("position", placeHolders[documentsLoaded].position)
				el.setAttribute("rotation", placeHolders[documentsLoaded].rotation)
			} else { // everything else slightly stacked
				el.object3D.position.x += documentsLoaded/10
				el.object3D.position.y -= documentsLoaded/10
				el.object3D.position.z += documentsLoaded/100
			}
			documentsLoaded++
			// TODO consider
				//  aligning the card and title too
				// or visually linking them with line

			// listen to page change events
			el.addEventListener("pagechanged", e => { 
				console.log( "pagechanged", e.detail ) 
				setTimeout( _ => setTextAsHighlightable(), 2000 )
			})
		})

		let openedFiles = []

		AFRAME.scenes[0].addEventListener("jsonhtrefloaded", e => {
			Array.from( document.querySelectorAll(".reference-entry-card") ).map( el => {
				let filename = "/saved/pdfxml/"+el.data.doipdfurl.replace(/.*pdf\//,'').replace(/.*\//,'')+".xml"
				el.setAttribute("onreleased", "showFile('"+filename+"'); adjustLoadedReferences(); addManaMenu(); addDemoKeyboardThenHide(); selectedElements.at(-1).element.setAttribute('onreleased', '');" ) // removing itself after,  no need to re-open the same file
			})
			Array.from( document.querySelectorAll(".reference-entry") ).map( el => {
				el.setAttribute("troika-text", "outlineWidth", 0)
			})

			/*
			placeHolders.map( ph => {
				let el = document.createElement("a-box")
				el.setAttribute("wireframe", true)
				el.setAttribute("opacity", .1)
				el.setAttribute("scale", "1 1.2 .1")
				el.setAttribute("position", ph.position) // not actually correct... only the first one is
				el.setAttribute("rotation", ph.rotation)
				AFRAME.scenes[0].appendChild(el)
				setTimeout( _ => {
					el.object3D.position.x += .5
					el.object3D.position.y -= .6
					el.object3D.position.z += .05
				},100)
			})
			*/

			setTimeout( _ => makeAnchorsVisibleOnTargets(), 1000)
			//document.querySelector("a-console").setAttribute("visible", true)
			//document.querySelector("a-console").setAttribute("height", 1.5)
		})

		AFRAME.scenes[0].addEventListener("useraddednote", e => {
			let el = e.detail.element
			el.setAttribute("troika-text", "outlineWidth", 0)
			el.setAttribute("color", "black")
			// setTimeout( _ => el.object3D.position.z -= .1, 200) // does not seem to work
			el.classList.add(classNameToBeSaved)  // does not seem to suffice
			toSave.notes.push( el )
			jxrhighlight()
		})

	}, 500) // required due to past demos forcing a shortcut ( setTimeout() after cleanSlateUI() ) 

	// saving -------------------------------------------------------------------------------------------------------------------------------------------------

	setTimeout( _ => {
		if (remote_storage_url) window.loadFromRemoteStorage( remote_storage_url )
	}, 5000 )

	window.appendSpatially = _ => {
		// TODO should not remove the original
		let newNote = addNewNote( selectedElements.at(-1).element.getAttribute("value") )
		setTimeout( _ => {
			newNote.setAttribute("position", AFRAME.utils.coordinates.stringify( pinches.filter( p => p.primary ).at(-1).position ) )
			newNote.setAttribute("color", "black")
			newNote.object3D.lookAt( player.object3D.position )
			// billboard (~ish) on initial drop then let user adjust if wanted
		 }, 200 )

		selectedElements.at(-1).element.setAttribute("color","pink")
		// does nothing visible

		newNote.setAttribute("troika-text", "outlineWidth", 0)
		// should move to the release position instead of reset
		newNote.classList.add(classNameToBeSaved) 

		setTimeout( _ => {
			AFRAME.scenes[0].setAttribute('live-selector-line__citation_'+Date.now(), {
				start: newNote,
				end: selectedElements.at(-1).element })
			console.log( 'released', selectedElements.at(-1).element.getAttribute("value") )
			console.log( 'released', selectedElements.at(-1).element.getAttribute("position") )
			console.log( 'released', selectedElements.at(-1).element.getAttribute("originalposition") )
		 }, 500 )
		highlights.push( newNote )
		toSave.highlights.push( newNote )
	}

	window.flattenSpatialManuscript = function (savingClass=classNameToBeSaved){
		manuscript.setAttribute("visible", true)
		applyToClass(savingClass, el => {
			let value = el.getAttribute("value")
			if (!value.startsWith("jxr" )) manuscript.children[0].setAttribute( "value", 
				manuscript.children[0].getAttribute( "value")
				+ "\n" + value
			)
		})
		// lose formatting
		highlights.map( h => { manuscript.children[0].setAttribute( "value", manuscript.children[0].getAttribute( "value") + "\n" + h.getAttribute("value") ) })
		// TODO position itself should matter, e.g. sorting on position y value
	}

	window.flattenManuscriptExportToDocument = function (savingClass=classNameToBeSaved){
		async function w(path = "/file.txt"){ return await webdavClient.putFileContents(path, manuscript.children[0].getAttribute("value") ) }
		written = w(subdirWebDAV+usernamePrefix+saveBucketName+'.txt')
	}

	window.getDataToSave = function (){ // replaced by dedicated structure (didn't seem reliable)
		// TODO include source documment so that it can be loaded too

		let minimalData = {}
		minimalData.notes = []
		minimalData.highlights = []
		toSave.notes.map( el => {
			minimalData.notes.push({ value : el.getAttribute("value"), position: el.getAttribute("position"), rotation: el.getAttribute("rotation") })
			// rotation / position could be shortened
		})
		toSave.highlights.map( el => {
			minimalData.highlights.push({ value : el.getAttribute("value"), position: el.getAttribute("position"), rotation: el.getAttribute("rotation") })
		})
		return minimalData
	}
	window.saveToLocalStorage = function (savingClass=classNameToBeSaved){
		localStorage.setItem(saveBucketName, JSON.stringify( getDataToSave(savingClass) ) )
	}

	// assume that elements already exist as entities and are uniquely identifiable via their value (content based, NOT id)
	window.loadFromLocalStorage = function(){
		window.displaySavedData( JSON.parse( localStorage.getItem(saveBucketName) ) )
	}

	window.loadFromRemoteStorage = function( lastSaveURL = "/"+usernamePrefix+saveBucketName+".json"){
		// could rely on showFile instead with a new filter endingWith e.g. savingDataDemo_q3_annotatedbibliography.json
		// e.g. showFile("https://companion.benetou.fr/q3_annotatedbibliography_savingDataDemo_q3_annotatedbibliography.json")
		fetch(lastSaveURL).then( res => res.json() ).then( json => { window.displaySavedData( json ) } )
	}

	window.displaySavedData = function( savedDataFromPreviousSession ){
		// should also display document higlights are from...

		console.log( savedDataFromPreviousSession )
		if ( !savedDataFromPreviousSession.notes ) savedDataFromPreviousSession.notes = []
		// TODO metadata of provenance, being able to toggle show/hide all data from 1 source
		savedDataFromPreviousSession.notes.map( n => {
			let newNote = addNewNote( n.value, n.position )
			newNote.setAttribute("rotation", n.rotation )
			newNote.classList.add(classNameToBeSaved) // for re-saving
			toSave.notes.push( newNote )
		})
		highlights = []
		savedDataFromPreviousSession.highlights.map( h => {
			let newNoteFromHighlight = addNewNote( h.value, h.position )
			newNoteFromHighlight.classList.add(classNameToBeSaved) // for re-saving
			toSave.highlights.push( newNoteFromHighlight )
			newNoteFromHighlight.setAttribute("rotation", h.rotation )
			highlights.push( newNoteFromHighlight )
			Array.from( document.querySelectorAll(".highlightabletext") )
				.filter(el => h.value == el.getAttribute("value"))
				.map(el=> {
					el.setAttribute("color", highlightColor)
					AFRAME.scenes[0].setAttribute('live-selector-line__citation_'+Date.now(), {
						start: newNoteFromHighlight,
						end: el })
				})
		})
		// TODO should allow for re-saving, for now does not seem to work
	}

	window.saveToRemoteStorage = function (savingClass=classNameItemsToSave){
		savedURL = usernamePrefix+saveBucketName+'_'+Date.now()+'.json'
		async function w(path = "/file.txt"){ return await webdavClient.putFileContents(path, JSON.stringify( getDataToSave(savingClass) )) }
		written = w ( subdirWebDAV+savedURL )
		//if (written){ fetch('https://ntfy.benetou.fr/fileuploadtowebdav', { method: 'POST', body: 'added '+usernamePrefix+saveBucketName }) }
	}
}

function showHighlightableFile( el ){
	let filename = "/saved/pdfxml/"+el.data["bibtex-data"]["source-pdf"].replace(/.*pdf\//,'').replace(/.*\//,'')+".xml"
	el.setAttribute("onreleased", "showFile('"+filename+"'); adjustLoadedReferences(); addManaMenu(); setTimeout( _ => setTextAsHighlightable(), 1000 ); addDemoKeyboardThenHide(); " )
}

function addDemoKeyboardThenHide(){
	if (keyboardAdded) return
	keyboardAdded = true
	// performance hit despite non visible, due to keyBoardCheck interval (lowered frequency from 20ms to 100ms but should be optimized instead)
	let kbdel = addDrumKeyboard(color="#d3e3e5")
	kbdel.addEventListener("keyboard-keypressed", e => { 
		if (keyboard.getAttribute("visible")) {
			audio.play() 
			// mirror typing
			keyboardwidget.setAttribute("value", "<"+ hudTextEl.getAttribute("value") + ">")
		}
	})
	// does not handle <> BKSP
	kbdel.addEventListener("keyboard-entered", e => { 
		// reset after typed note
		keyboardwidget.setAttribute("value", "<>")
		if (keyboard.getAttribute("visible")) {
			audio.play() 
		}
	})

	setTimeout( _ => {
		keyboard.setAttribute("visible", false)
	}, 500 )

	// could also add the movable version
	window.showBBoxOfElement = function( el ){
		var bbox = new THREE.Box3().setFromObject(el.object3D);
		const helper = new THREE.Box3Helper( bbox, 0xd3e3e5 )
		helper.name = "keyboardhelper"
		AFRAME.scenes[0].object3D.add( helper )
		return helper
	}

	setTimeout( _ => {
		let helper = showBBoxOfElement( keyboard )
		helper.visible = false

		setTimeout( _ => { 
			var lastKnownPositionKeyboardMover = helper.position
			let el = addNewNote('<>', AFRAME.utils.coordinates.stringify(helper.position) )
			el.setAttribute("onreleased", "movedKeyboard()")
			el.setAttribute("visible", "false")
			el.id = "keyboardwidget"
			window.movedKeyboard = function (){
				let newPos = selectedElements.at(-1).element.getAttribute("position").clone()
				let diff = lastKnownPositionKeyboardMover.sub(newPos) 
				Array.from( document.querySelectorAll(".keys_from_drumsticks") ).map( k => { k.object3D.position.sub( diff ) })
				lastKnownPositionKeyboardMover = newPos
				// should update bbox too
				AFRAME.scenes[0].object3D.remove( helper )
				helper = showBBoxOfElement( keyboard )
			}
		}, 500 )
		
	}, 1000 )
}

function wristShortcutNextStep(){ // TODO untested
	if (wristSteps >= wristShortcut.length-1 ) return
	wristShortcut = wristStepShortcuts[++wristSteps]
}

let manaMenuAdded = false

function addManaMenu(){
	if (manaMenuAdded) return
	manaMenuAdded = true
	let optionA = document.createElement("a-troika-text") 
	optionA.id = "other_text"
	setTimeout( _=>{
		//optionA.setAttribute("value", "save and export")
		optionA.setAttribute("value", "keyboard")
		optionA.setAttribute("position", "0 0 -.06")
		optionA.setAttribute("scale", ".1 .1 .1")
		optionA.setAttribute("color", "black")
		optionA.setAttribute("rotation", "0 -90 0") // to adjust, for index finger tip
		//el.setAttribute("rotation", "0 -90 180") // for thumb
		AFRAME.scenes[0].appendChild( optionA )
		AFRAME.scenes[0].setAttribute("bind-element-to-finger__other", { hand: 'r_handMeshNode', finger: 'middle-finger-tip', target: '#other_text' } )
	}, 500) // enough time for element to exist and thus bind

	let el = document.createElement("a-troika-text") 
	el.id = "highlight_text"
	setTimeout( _=>{
		el.setAttribute("value", "highlight text") // TODO togglable instead
		// via ("highlightabletext") .setAttribute("onreleased",

		el.setAttribute("position", "0 0 -.08")
		el.setAttribute("scale", ".1 .1 .1")
		el.setAttribute("color", "black")
		el.setAttribute("rotation", "0 -90 0") // to adjust, for index finger tip
		//el.setAttribute("rotation", "0 -90 180") // for thumb
		AFRAME.scenes[0].appendChild( el )
		AFRAME.scenes[0].setAttribute("bind-element-to-finger__highlight", { hand: 'r_handMeshNode', finger: 'index-finger-tip', target: '#highlight_text' } )
	}, 500) // enough time for element to exist and thus bind

	//let manamenu_last_pressed_option_kbd = 0
	// to change with each step : update wrists and fingers actions
	setInterval( el => {
		if ( !AFRAME.scenes[0].object3D.getObjectByName("r_handMeshNode") ) return
		if ( !document.getElementById("highlight_text") ) return
		let jr = AFRAME.scenes[0].object3D.getObjectByName("r_handMeshNode")?.parent.getObjectByName("index-finger-tip").position
		let jrm = AFRAME.scenes[0].object3D.getObjectByName("r_handMeshNode")?.parent.getObjectByName("middle-finger-tip").position
		let jl = AFRAME.scenes[0].object3D.getObjectByName("l_handMeshNode")?.parent.getObjectByName("index-finger-tip").position

		let c = highlight_text.getAttribute("color", "white") 

		// consider refractory period
		if ( jr.distanceTo(jl) < .05){
			(c == "black") ? highlight_text.setAttribute("color", "white") : highlight_text.setAttribute("color", "black")
			// TODO toggle on/off a way to allow/prevent highlighting
				// see setTextAsHighlightable()
		}
		if ( jrm.distanceTo(jl) < .05){
			/*
			if ( Date.now() - manamenu_last_pressed_option_kbd < 500 ) 
				console.warn('should be ignoring, last 500ms already')
			} else { 
				manamenu_last_pressed_option_kbd = Date.now()
				// and should toggle keyboard properties
			}
			*/
			keyboard.setAttribute("visible", !keyboard.getAttribute("visible") )
			AFRAME.scenes[0].object3D.getObjectByName("keyboardhelper").visible = !AFRAME.scenes[0].object3D.getObjectByName("keyboardhelper").visible
			keyboardwidget.setAttribute("visible", !keyboardwidget.getAttribute("visible"))
		}
		// should check with middle finger tip too for other_text
	}, 50)

		// if doing so, consider displaying
			// the current step
			// actions available
}

function mobileTest(){
	// const rightHand = xrDevice.hands['right'];
	setTimeout( _ => {
		AFRAME.scenes[0].enterVR() 
		//document.querySelector("a-console").setAttribute("visible", true)
		document.querySelector("a-console").setAttribute("position", "-.2 1.6 -0.3")
		document.querySelector("a-console").setAttribute("rotation", "0 0 0")

		let hands = window.xrdevice.hands

		// testing wrist shortcut
		//setTimeout( _ => { hands['right'].position.set(-.27,1.45 ,-.28  ) }, 40) 
		// can't get the right position... binded hjkl to move right hand instead

		// testing the mana menu
		setTimeout( _ => { hands['right'].position.set(.3,1.4 ,-.2  ) }, 100) 
		setTimeout( _ => { hands['left'].position.set(.25, 1.4 ,-.2  ) }, 1000) 
	}, 1000) 
}

	/*
	Step 1:  Select “SPORE: A Storybreaking Machine,” by Daniel Roßner, Claus Atzenbeck, Sam Brooker from the works accessible from the ACM HT’23 list of articles, and arrange it in the Knowledge Space so that it can be read
	    • When selecting the card that contains the data for this article, the user pinches the card to move it toward themselves in order to inspect it and, then, places it in the Knowledge Space the user wishes to read it from
	    • To open the card into a pull PDF, the user pinches with left hand. The card will transform into a document
	    • When the user is finished reading the card, the card be returned by some action like the user tapping left wrist sphere
	*/

let adjustedLibrary = false
function adjustLoadedReferences(xOffset=1.2){
	if (adjustedLibrary) return
	adjustedLibrary = true
	Array.from( document.querySelectorAll(".reference-entry") ).map( el => {
		el.setAttribute("target", "")
		el.object3D.translateX(xOffset)
		//el.setAttribute("onpicked", "puckFromVolumetricFrame()")
		// could hide the ones that do not have purple box children
	})
	Array.from( document.querySelectorAll(".reference-entry-card") ).map( el => {
		el.object3D.translateX(xOffset)
		// optional : use move of all cards
	})
}

// TODO works only for the first page, should be updated on pagechanged
function setTextAsHighlightable(){
	/*
	Step 2: Read the article and highlight salient parts 
	    • The user reads through the article and highlights parts of it the user finds salient for the abstract that they will input into the AB
	*/
	Array.from( document.querySelectorAll(".highlightabletext") )
		.map(el => {
			el.setAttribute("onreleased", el.getAttribute("onreleased") + '; appendSpatially(); ' )
			// problematic... consider the cloning used with images
		} )
	// TODO use new picker instead, allow for manipulating doc too
	Array.from( document.querySelectorAll(".highlightimagefromxmlitem") )
		.map(el => {
			// el.removeAttribute("onreleased") // still vanishes
			// try to snap back in place
			// el.setAttribute("onreleased", "console.log('image released'); selectedElements.at(-1).element.setAttribute('position','.1 .1 .1')")
				// still vanishes...
			//el.setAttribute("onreleased", "console.log('image released'); selectedElements.at(-1).element.setAttribute('position','"+ el.initialPosition + "')")
			el.setAttribute("onreleased", "let el=selectedElements.at(-1).element.cloneNode(true); AFRAME.scenes[0].appendChild(el); el.setAttribute('position', AFRAME.utils.coordinates.stringify( pinches.filter( p => p.primary ).at(-1).position ) );")
			// recreate another image... clone and append again
				// missed the rotation though
		} )

	// probably deprecated now that we rely on card dropping to open file
	Array.from( document.querySelectorAll("a-troika-text") )
		.filter( el => el.getAttribute("value").startsWith("jxr showFile") )
		.map( el => el.object3D.position.z-=.3 )

}

// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// ---------- deprecated but kept if older ideas could be useful
// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------

function ignoreTheRest(){ 
	let toSave = {}
	toSave.highlights = []
	toSave.notes = []

	AFRAME.scenes[0].addEventListener("useraddednote", e => {
		let el = e.detail.element
		el.setAttribute("onpicked", "startRingCheck()" )
		el.setAttribute("onreleased", "endRingCheck()" )
		el.setAttribute("troika-text", "outlineWidth", 0)
		el.classList.add(classNameToBeSaved)  // does not seem to suffice
		toSave.notes.push( el )
		jxrhighlight()
	})

	ringAdded = true // skip ring contextual menu
	let newRingBigFont = addRing("jxr setFontSize(1)", '-.6 1.5 -.5')
	newRingBigFont.children[0].setAttribute("annotation", "content:reset font size")
	newRingBigFont.children[0].setAttribute("rotation", "90 0 0")
	let newRingSmallFont = addRing("jxr setFontSize(2)", '-.6 1.2 -.5')
	newRingSmallFont.children[0].setAttribute("annotation", "content:bigger font size")
	newRingSmallFont.children[0].setAttribute("rotation", "90 0 0")
	// not flexible enough from shortcut in executeRing()

	setInterval( _ => {
		ringAdded = true // skip ring contextual menu
		if ( document.getElementById("selectionnote")) selectionnote.setAttribute("visible", "false")
		jxrhighlight()
	}, 200)

	// unused for now due, left as reminder it should be generalized
	window.increaseFontSize = _ => {
		let el = selectedElements.at(-1).element
		el.setAttribute("troika-text", "fontSize",
			el.getAttribute("troika-text", "fontSize") * 2
		)
	}

	// cleanup other rings (shoulnd't have to be done when testing single ring)
	rings.setAttribute("visible", "true")
	Array.from( rings.children ).map( el => el.setAttribute("visible", "false"));
	Array.from( active_rings.children ).map( el => el.setAttribute("visible", "false"));
	active_rings.setAttribute("visible", "true")
	newRingBigFont.setAttribute("visible", "true")
	newRingSmallFont.setAttribute("visible", "true")

	const docIds = [ '3342220.3343669', '3209542.3209570']
	// could also be parameters via showfile
	/*
	const testUrlParams = new URLSearchParams( "showfile=175235.175237.pdf-0.jpg" )
	parametersViaURL(testUrlParams)
	*/

	// image only '276627.276630' (scan)
	showFile('/saved/pdfxml/3342220.3343669.xml') // working example as others might not have highlightable text
	showFile('/saved/pdfxml/'+docIds[1]+'.xml') 

	// TODO remove after testing
	document.querySelector("a-console").setAttribute("visible", true)
	basiccommands.setAttribute("visible", true)
	// at least useful to reload

	/*
	Step 3: Prepare to enter data into the blank document.  
	    • The user accesses the blank document, arrangiing it next to the article. This action can be achieved various ways, one of which by tapping the right wrist cube.
	*/

	setTimeout( _ => {
		document.getElementById("page_from__saved_pdfxml_3342220.3343669.xml").object3D.translateY(.7)
		// other document
		document.getElementById("page_from__saved_pdfxml_"+docIds[1]+".xml").object3D.translateY(.7)
		document.getElementById("page_from__saved_pdfxml_"+docIds[1]+".xml").object3D.translateX(1.1)

		Array.from( document.querySelectorAll(".keys_from_drumsticks") ).map( k => k.object3D.position.y-=.3 )
		// color keeps on changing due to position check
		// Array.from( document.querySelectorAll(".keys_from_drumsticks") ).map( k => k.setAttribute("color", "red") )
		// see k.setAttribute("color", "lightgreen") that could become a parameter

		// keypress highlight, see also the SHIFT modified with green hand demo
		document.addEventListener('keypress', event => {
			let el = document.getElementById('keys_from_drumsticks_0_'+event.key.toUpperCase() )
			if (el) {
				el.setAttribute("wireframe", "true")
				setTimeout( _ => el.setAttribute("wireframe", "false"), 300 )
			}
		})
	}, 3000 )

	/*
	Step 4: Enter data on to the blank document
	    • Interact with the keyboard, moving it where it needs to be. The keyboard can be developed so that users can write on the blank document while inside the Knowledge Space using a virtual keyboard (which would be very innovative), or they can use a Bluetooth keyboard and see which keys are tapped. Frode wants a long-press to highlight key in a ‘select’ color, not repeat, to help use know if their fingers are in the right places
	*/
	setTimeout( _ => {
		let el = addDrumKeyboard(color="#d3e3e5")
		//audio.src = "Keyboard_Clicky_8.mp3"
		el.addEventListener("keyboard-keypressed", e => {
			// console.log('key pressed:', e.detail.value )
			if ( hudTextEl.getAttribute("value").slice(0,3) == "jxr" ) colorJxrEl( el )
			audio.play()
			// see from https://mechvibes.com/sound-packs/
				// index cherrymx-black-abs_config.json
				// actual sound cherrymx-black-abs_sound.ogg

		})

		// moved down a bit
			// done with Array.from( document.querySelectorAll(".keys_from_drumsticks") ).map( k => k.object3D.position.y-=.3 )

		// TODO make keyboard user movable instead
		setTimeout( _ => {
			var bbox = new THREE.Box3().setFromObject(keyboard.object3D);
			const helper = new THREE.Box3Helper( bbox, 0xd3e3e5 )
			AFRAME.scenes[0].object3D.add( helper )
			setTimeout( _ => { 
				var lastKnownPositionKeyboardMover = helper.position
				let el = addNewNote('<>', AFRAME.utils.coordinates.stringify(helper.position) )
				el.setAttribute("onreleased", "movedKeyboard()")
				window.movedKeyboard = function (){
					Array.from( document.querySelectorAll(".keys_from_drumsticks") ).map( k => {
						let newPos = selectedElements.at(-1).element.getAttribute("position") 
						k.object3D.position.add( lastKnownPositionKeyboardMover.sub(newPos) )
						lastKnownPositionKeyboardMover = newPos
					})
				}
			}, 500 )
			
		}, 500 )
		// see filters/pdf_unpacked.xml.js with target on rootEl

	}, 3000 )

	/*
	Step 5: Move text from the article
	    • Select (e.g., pinch) the text from the article that was highlighted and move it out of the article into the Knowledge Space to inspect it
	    • Also, move it on to the blank document where it populates the blank document with the bibliographic metadata and the text that was highlighted
	*/

	/*
	Step 6: Add content on the blank document with the keyboard
	    • Using the keyboard, the user inputs information onto the blank document, causing the text to appear below text already inputted
	*/

	/*
	Step 7: Repeat this activity with “Melody: A Platform for Linked Open Data Visualisation and Curated Storytelling,” by Giulia Renda, Marilena Daquino, Valentina Presutti from the works accessible from the ACM HT’23 list of articles. 
	*/

	// TODO save state
		// see window.saveToLocateStorage = function (savingClass=classNameItemsToSave)
	const classNameToBeSaved = "tobesaved"
	let testingCommands = [
		{value:'flattenManuscriptExportToDocument()', annotation: "export to .txt flatten spatial manuscript"},
		{value:'flattenSpatialManuscript()', annotation: "flatten spatial manuscript"},
		{value:'saveToRemoteStorage()', annotation: "save remotely"},
	]
	let DISABLEtestingCommands = [ // TODO re-enable
		{value:'loadFromLocalStorage()', annotation: "load locally"},
		{value:'saveToLocalStorage()', annotation: "save locally"},
		{value:'loadFromRemoteStorage()', annotation: "load remotely"},
		{value:'saveToRemoteStorage()', annotation: "save remotely"},
	]
	let elements = testingCommands
	.map( (c,i) => {
		let el = addNewNote("jxr " + c.value, "-0.5 "+(0.8+i/10)+" -.45" ) 
		el.setAttribute("annotation", "content:"+ testingCommands[i].annotation) 
		el.classList.add(classNameToBeSaved) 
		el.setAttribute("rotation", "90 0 0")
	})

	// TODO test
	window.flattenSpatialManuscript = function (savingClass=classNameToBeSaved){
		manuscript.setAttribute("visible", true)
		applyToClass(savingClass, el => {
			let value = el.getAttribute("value")
			if (!value.startsWith("jxr" )) manuscript.children[0].setAttribute( "value", 
				manuscript.children[0].getAttribute( "value")
				+ "\n" + value
			)
		})
		// lose formatting
		highlights.map( h => { manuscript.children[0].setAttribute( "value", manuscript.children[0].getAttribute( "value") + "\n" + h.getAttribute("value") ) })
		// TODO position itself should matter, e.g. sorting on position y value
	}

	window.flattenManuscriptExportToDocument = function (savingClass=classNameToBeSaved){
		async function w(path = "/file.txt"){ return await webdavClient.putFileContents(path, manuscript.children[0].getAttribute("value") ) }
		written = w(subdirWebDAV+usernamePrefix+saveBucketName+'.txt')
	}

	const saveBucketName = "savingDataDemo_q3_annotatedbibliography_spatial"
	window.getDataToSave = function (){ // replaced by dedicated structure (didn't seem reliable)
		let minimalData = {}
		minimalData.notes = []
		minimalData.highlights = []
		toSave.notes.map( el => {
			minimalData.notes.push({ value : el.getAttribute("value"), position: el.getAttribute("position"), rotation: el.getAttribute("rotation") })
			// rotation / position could be shortened
		})
		toSave.highlights.map( el => {
			minimalData.highlights.push({ value : el.getAttribute("value"), position: el.getAttribute("position"), rotation: el.getAttribute("rotation") })
		})
		return minimalData
	}
	window.saveToLocalStorage = function (savingClass=classNameToBeSaved){
		localStorage.setItem(saveBucketName, JSON.stringify( getDataToSave(savingClass) ) )
	}

	// assume that elements already exist as entities and are uniquely identifiable via their value (content based, NOT id)
	window.loadFromLocalStorage = function(){
		window.displaySavedData( JSON.parse( localStorage.getItem(saveBucketName) ) )
	}

	window.loadFromRemoteStorage = function( lastSaveURL = "/q3_annotatedbibliography_savingDataDemo_q3_annotatedbibliography.json"){
		// could rely on showFile instead with a new filter endingWith e.g. savingDataDemo_q3_annotatedbibliography.json
		// e.g. showFile("https://companion.benetou.fr/q3_annotatedbibliography_savingDataDemo_q3_annotatedbibliography.json")
		fetch(lastSaveURL).then( res => res.json() ).then( json => { window.displaySavedData( json ) } )
	}
	const remote_storage_url = urlParams.get('remoteStorageURL');
	setTimeout( _ => {
		if (remote_storage_url) window.loadFromRemoteStorage( remote_storage_url )
	}, 5000 )
	// this should happen only AFTER the document is loaded and displayed
	// testable as https://companion.benetou.fr/index.html?username=q3_annotatedbibliography&remoteStorageURL=/q3_annotatedbibliography_savingDataDemo_q3_annotatedbibliography.json

	// how to maintain provenance, have each visually identifiable
		// but also reconcialiation when needed, e.g. UI
	// window.loadFromRemoteStorage( remote_storage_url_A )
	// window.loadFromRemoteStorage( remote_storage_url_B )

	window.displaySavedData = function( savedDataFromPreviousSession ){
	if ( !savedDataFromPreviousSession.notes ) savedDataFromPreviousSession.notes = []
		// TODO metadata of provenance, being able to toggle show/hide all data from 1 source
		savedDataFromPreviousSession.notes.map( n => {
			let newNote = addNewNote( n.value, n.position )
			newNote.setAttribute("rotation", n.rotation )
		})
		highlights = []
		savedDataFromPreviousSession.highlights.map( h => {
			let newNoteFromHighlight = addNewNote( h.value, h.position )
			newNoteFromHighlight.setAttribute("rotation", h.rotation )
			highlights.push( newNoteFromHighlight )
			Array.from( document.querySelectorAll(".highlightabletext") )
				.filter(el => h.value == el.getAttribute("value"))
				.map(el=> {
					el.setAttribute("color", highlightColor)
					AFRAME.scenes[0].setAttribute('live-selector-line__citation_'+Date.now(), {
						start: newNoteFromHighlight,
						end: el })
				})
		})
	}

	window.saveToRemoteStorage = function (savingClass=classNameItemsToSave){
		async function w(path = "/file.txt"){ return await webdavClient.putFileContents(path, JSON.stringify( getDataToSave(savingClass) )) }
		written = w(subdirWebDAV+usernamePrefix+saveBucketName+'.json')
		//if (written){ fetch('https://ntfy.benetou.fr/fileuploadtowebdav', { method: 'POST', body: 'added '+usernamePrefix+saveBucketName }) }
	}

	// should be added to ... 
		// new notes see AFRAME.scenes[0].setAttribute("useraddednote-append-to", "target:#manuscript")
			// thus class "manuscriptnote"
		// should save their content too namely addingNewNote back with their values too

		// start with setInterval

		// reset (initial layout)
			// could refresh while preventing load?
				// not ideal as kicks out of XR on VisionPro
		// history of undo

	// from meeting of the 16th July 2025

		// ring to bold line from manuscript
			// need new layout, not single element

		// remove the cited document
			// not the actual focus

		// bring document to the center
			// showing the result, why all this work
			// toggle flatten/volumetric views

} // ignore function

