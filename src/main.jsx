import React from "react";
import { createRoot } from "react-dom/client"
import "bootstrap/dist/css/bootstrap.min.css"
import './PhysicianOrderSheet.css'
import PhysicianOrderSheet from './PhysicianOrderSheet'



createRoot(document.getElementById('root')).render(<PhysicianOrderSheet /> )