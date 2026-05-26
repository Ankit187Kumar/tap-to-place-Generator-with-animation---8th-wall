// Copyright (c) 2022 8th Wall, Inc.
//
// app.js is the main entry point for your 8th Wall app. Code here will execute after head.html
// is loaded, and before body.html is loaded.

import './index.css'

// Import animation-mixer to register the component
import './animation-mixer'

// Load HDR environment helper and register custom A-Frame components
import './hdr-environment'
import {tapPlaceComponent} from './tap-place'

AFRAME.registerComponent('tap-place', tapPlaceComponent)
