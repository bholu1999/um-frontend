import axios from 'axios';
import 'ol/ol.css';
import 'ol-layerswitcher/dist/ol-layerswitcher.css';
import React, { useState, useEffect, useRef } from 'react';
import { Map, View } from 'ol';
import ImageLayer from 'ol/layer/Image';
import ImageWMS from 'ol/source/ImageWMS';
import LayerGroup from 'ol/layer/Group';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector'
import TileLayer from 'ol/layer/Tile';
import TileWMS from 'ol/source/TileWMS';
import XYZ from 'ol/source/XYZ';
import { Draw, Modify, Snap } from 'ol/interaction';
import { LineString, Point } from 'ol/geom';
import { createBox } from 'ol/interaction/Draw';
import { Fill, Stroke, Style, Circle, RegularShape, Text, Circle as CircleStyle } from 'ol/style';
import { GeoJSON, WKT, GML } from 'ol/format';
import LayerTile from 'ol/layer/Tile';
import Tile from 'ol/layer/Tile';
import MousePosition from 'ol/control/MousePosition';
import { ZoomToExtent, FullScreen, ScaleLine, Control, Attribution, defaults as defaultControls } from 'ol/control';
import { toStringHDMS } from 'ol/coordinate';
import OSM from 'ol/source/OSM';
import Overlay from 'ol/Overlay';
import { transformExtent } from 'ol/proj'
import LayerSwitcher from 'ol-layerswitcher';
import { getArea, getLength } from 'ol/sphere';
import './../../assets/style.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

let initialMap;
let myOverlay = Overlay;

const Map2D = (args) => {

    const geoserverWMSURL1 = 'https://geoserver.haketech.com/geoserver/wms';
    const geoserverWFSURL1 = 'https://geoserver.haketech.com/geoserver/wfs';
    const geoserverWMSURL = 'https://geoserver01.haketech.com/geoserver/wms';
    const geoserverWFSURL = 'https://geoserver01.haketech.com/geoserver/wfs';
    const geoserverWFSDataURL = 'https://geoserver01.haketech.com/geoserver/btrt/wfs?service=WFS&version=1.0.0';
    const btrtGeoserverURL1 = "https://geoserver.haketech.com/geoserver/btr/wms";
    const btrtGeoserverURL = "https://geoserver01.haketech.com/geoserver/btrt/wms";

    const [map, setMap] = useState();

    const mapElement = useRef();
    const mapRef = useRef();
    mapRef.current = map;

    const [measureParams, setMeasureParams] = useState({
        measureType: '', measureSource: null, measureLayer: null, modify: null, tipPoint: null, showSegments: true, clearPrevious: false, draw: null,
        style: new Style({
            fill: new Fill({
                color: 'rgba(255, 255, 255, 0.2)',
            }),
            stroke: new Stroke({
                color: 'rgba(255, 0, 0, 0.7)',
                lineDash: [10, 10],
                width: 3,
            }),
            image: new CircleStyle({
                radius: 5,
                stroke: new Stroke({
                    color: 'rgba(0, 0, 0, 0.7)',
                }),
                fill: new Fill({
                    color: 'rgba(255, 255, 255, 0.2)',
                }),
            }),
        }),
        labelStyle: new Style({
            text: new Text({
                font: '14px Calibri,sans-serif',
                fill: new Fill({
                    color: 'rgba(0, 0, 0, 1)',
                }),
                backgroundFill: new Fill({
                    color: 'rgba(255, 255, 0, 0.5)',
                }),
                padding: [3, 3, 3, 3],
                textBaseline: 'bottom',
                offsetY: -15,
            }),
            image: new RegularShape({
                radius: 8,
                points: 3,
                angle: Math.PI,
                displacement: [0, 10],
                fill: new Fill({
                    color: 'rgba(0, 0, 0, 0.7)',
                }),
            }),
        }),
        tipStyle: new Style({
            text: new Text({
                font: '12px Calibri,sans-serif',
                fill: new Fill({
                    color: 'rgba(0, 0, 0, 1)',
                }),
                backgroundFill: new Fill({
                    color: 'rgba(255, 255, 0, 0.4)',
                }),
                padding: [2, 2, 2, 2],
                textAlign: 'left',
                offsetX: 15,
            }),
        }),
        modifyStyle: new Style({
            image: new CircleStyle({
                radius: 5,
                stroke: new Stroke({
                    color: 'rgba(0, 0, 0, 0.7)',
                }),
                fill: new Fill({
                    color: 'rgba(0, 0, 0, 0.4)',
                }),
            }),
            text: new Text({
                text: 'Drag to modify',
                font: '12px Calibri,sans-serif',
                fill: new Fill({
                    color: 'rgba(0, 0, 0, 1)',
                }),
                backgroundFill: new Fill({
                    color: 'rgba(255, 255, 0, 0.7)',
                }),
                padding: [2, 2, 2, 2],
                textAlign: 'left',
                offsetX: 15,
            }),
        }),
        segmentStyle: new Style({
            text: new Text({
                font: '12px Calibri,sans-serif',
                fill: new Fill({
                    color: 'rgba(0, 0, 0, 1)',
                }),
                backgroundFill: new Fill({
                    color: 'rgba(255, 255, 0, 0.4)',
                }),
                padding: [2, 2, 2, 2],
                textBaseline: 'bottom',
                offsetY: -12,
            }),
            image: new RegularShape({
                radius: 6,
                points: 3,
                angle: Math.PI,
                displacement: [0, 8],
                fill: new Fill({
                    color: 'rgba(0, 0, 0, 0.4)',
                }),
            }),
        })
    });

    class QueryToolControl extends Control {

        constructor(opt_options) {
            const options = opt_options || {};
            debugger;
            const button = document.createElement('button');
            button.innerHTML = '<i class="fa fa-filter"></i>';

            const element = document.createElement('div');
            element.className = 'query-tool ol-unselectable ol-control';
            element.title = 'Query Tool';
            element.appendChild(button);

            super({
                element: element,
                target: options.target,
            });

            button.addEventListener('click', this.handleQueryTool.bind(this), false);
        }

        handleQueryTool() {
            customControlToggle("queryBuilderPanel");
        }
    }

    class EditToolControl extends Control {

        constructor(opt_options) {
            const options = opt_options || {};

            const button = document.createElement('button');
            button.innerHTML = '<i class="fa fa-pencil-alt"></i>';

            const element = document.createElement('div');
            element.className = 'edit-tool ol-unselectable ol-control';
            element.title = 'Edit Tool';
            element.appendChild(button);

            super({
                element: element,
                target: options.target,
            });

            button.addEventListener('click', this.handleEditTool.bind(this), false);
        }

        handleEditTool() {
            customControlToggle("editFeaturePanel");
        }
    }

    class MeasureToolControl extends Control {

        constructor(opt_options) {
            const options = opt_options || {};

            const button = document.createElement('button');
            button.innerHTML = '<i class="fa fa-ruler-combined"></i>';

            const element = document.createElement('div');
            element.className = 'measure-tool ol-unselectable ol-control';
            element.title = 'Measure Tool';
            element.appendChild(button);

            super({
                element: element,
                target: options.target,
            });

            button.addEventListener('click', this.handleMeasureTool.bind(this), false);
        }

        handleMeasureTool() {
            customControlToggle("measureToolPanel");
        }
    }

    class SwipeToolControl extends Control {

        constructor(opt_options) {
            const options = opt_options || {};

            const button = document.createElement('button');
            button.innerHTML = '<i class="fa fa-exchange-alt"></i>';

            const element = document.createElement('div');
            element.className = 'swipe-tool ol-unselectable ol-control';
            element.title = 'Swipe Tool';
            element.appendChild(button);

            super({
                element: element,
                target: options.target,
            });

            button.addEventListener('click', this.handleSwipeTool.bind(this), false);
        }

        handleSwipeTool() {
            customControlToggle("swipeLayerPanel");
        }
    }

    const containerRef = useRef(null);
    const closerRef = useRef(null);
    const popupContentRef = useRef(null);

    useEffect(() => {

        //let container = document.getElementById('popup');
        let container = containerRef.current;
        //let content = document.getElementById('popup-content');
        let content = popupContentRef.current;
        //let closer = document.getElementById('popup-closer');
        let closer = closerRef.current;

        getLayersForQueryBuilder();

        myOverlay = new Overlay({
            element: container,
            autoPan: {
                animation: {
                    duration: 250,
                },
            },
        });

        if (closer) {
            closer.onclick = function () {
                myOverlay.setPosition(undefined);
                closer.blur();
                return false;
            };
        } else {
            console.warn('Closer element not found');
        }

        let _OSMBasemap = new LayerTile({
            title: 'Open Street Map',
            type: 'base',
            visible: false,
            source: new OSM()
        });

        let _GoogleMapsSatellite = new Tile({
            'title': 'Google Maps Satellite',
            'type': 'base',
            visible: true,
            'opacity': 0.8,
            source: new XYZ({
                //attributions: [new Attribution({ html: '<a href=""></a>' })],
                //url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}&s=Ga'
                url: 'https://mt1.google.com/vt/lyrs=s&hl=pl&&x={x}&y={y}&z={z}'
            })
        });

        let _GoogleMapsHybrid = new Tile({
            'title': 'Google Maps Hybrid',
            'type': 'base',
            visible: false,
            'opacity': 0.8,
            source: new XYZ({
                //attributions: [new Attribution({ html: '<a href=""></a>' })],
                //url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}&s=Ga'
                url: 'https://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}&s=Ga'
            })
        });

        let _GoogleMapsTerrain = new Tile({
            'title': 'Google Maps Terrain',
            'type': 'base',
            visible: false,
            'opacity': 0.8,
            source: new XYZ({
                //attributions: [new Attribution({ html: '<a href=""></a>' })],
                //url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}&s=Ga'
                url: 'https://mt0.google.com/vt/lyrs=p&hl=en&x={x}&y={y}&z={z}'
            })
        });

        const basemaps = new LayerGroup({
            title: 'Basemaps',
            //fold: 'close',
            layers: [_GoogleMapsSatellite, _GoogleMapsHybrid, _GoogleMapsTerrain, _OSMBasemap]
        })

        let defaultLayerArr = [];

        defaultLayerArr.push(getWMSLayerConfig('btrt', 'BodolandAdmin', 'Admin Boundaries', 'BodolandAdmin', true, false, false, 'Polygon'));
        //defaultLayerArr.push(getWMSLayerConfig('btrt', 'panchayat_btc', 'Panchayat Boundaries', 'panchayat_btc', false, false, false, 'Polygon'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'touristwetland', 'Tourist Wetland', 'touristwetland', false, false, false, 'Polygon'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'reservedforest', 'Reserved Forest', 'reservedforest', false, false, false, 'Polygon'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'lulc', 'LULC', 'lulc', false, false, false, 'Polygon'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'religiousplace', 'Religious Place', 'religiousplace', false, false, false, 'Polygon'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'township', 'Township', 'township', false, false, false, 'Polygon'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'nationalpark', 'National Parks', 'nationalpark', false, false, false, 'Polygon'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'drainage', 'Drainage', 'drainage', false, false, false, 'Polygon'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'railway', 'Railway', 'railway', false, false, false, 'Line'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'road', 'Roads', 'road', false, false, false, 'Line'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'touristdest', 'Tourist Destination', 'touristdest', false, false, false, 'Point'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'majorplaces', 'Key Attraction', 'majorplaces', false, false, false, 'Point'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'picnicspots', 'Picnic Spots', 'picnicspots', false, false, false, 'Point'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'prop_tourism_dept', 'Properties Of Tourism', 'prop_tourism_dept', false, false, false, 'Point'));
        defaultLayerArr.push(getWMSLayerConfig('btrt', 'hotels', 'Hotel', 'hotels', false, false, false, 'Point'));


        //const getWMSLayerConfig = (workspace, layer, title, name, visibility, cqlFilter, rule, geomType, lay_style, _opacity)

        const defaultLayers = new LayerGroup({
            title: 'Layers',
            //fold: 'open',
            layers: defaultLayerArr
        });

        const mousePositionControl = new MousePosition({
            coordinateFormat: function (coord) {
                return toStringHDMS(coord);
            },
            projection: 'EPSG:4326',
            className: 'custom-mouse-position',
            target: document.getElementById('mouse-position'),
            undefinedHTML: '&nbsp;'
        });

        let zoomExtentIcon = document.createElement('i');
        zoomExtentIcon.classList.add('fa', 'fa-home');
        let fullScreenIcon = document.createElement('i');
        fullScreenIcon.classList.add('fa', 'fa-expand');

        initialMap = new Map({
            target: mapElement.current,
            layers: [
                basemaps,
                defaultLayers
            ],
            view: new View({
                projection: 'EPSG:4326',
                minZoom: 4,
                zoom: 8.8,
                center: [91.0, 26.5]
            }),
            controls: defaultControls({ attribution: false, zoom: true, rotate: false }).extend([
                mousePositionControl,
                new ScaleLine({ target: 'scale' }),
                new FullScreen({
                    label: fullScreenIcon,
                    source: document.getElementById('map-container')
                }),
                new ZoomToExtent({
                    extent: [91.14, 22.93, 92.33, 24.53],
                    label: zoomExtentIcon,
                })
            ]),
            overlays: [myOverlay]
        });


        let layerSwitcher = new LayerSwitcher({
            reverse: true,
            activationMode: 'click',
            tipLabel: 'Layerlist',
            groupSelectStyle: 'none',
            collapseTipLabel: 'Collapse'

        });
        initialMap.addControl(layerSwitcher);
        initialMap.addControl(new QueryToolControl());
        //initialMap.addControl(new EditToolControl());
        initialMap.addControl(new MeasureToolControl());
        //initialMap.addControl(new SwipeToolControl());

        initialMap.on('singleclick', function (evt) {
            registerInfoEvent(evt);
        });

        // initialMap.once('postrender', function (event) {
        //     document.getElementsByClassName('ol-zoom-extent')[0].children[0].click();
        //     mapZoomEvent(args.work_id, "GPWP");
        // });

        setMap(initialMap);

        // //Init Query Tool
        // getDistinctValueForLOV("GISDB:gp_vw", "gp_name", "gpList");
        // getDistinctValueForLOV("GISDB:district_vw", "location", "districtList");
        // getDistinctValueForLOV("GISDB:hp_gp_work_plans", "activity", "activityList");
        // getDistinctValueForLOV("GISDB:hp_gp_work_plans", "activity_group", "activityGroupList");

        initMeasureTool();
        // initSwipeTool();


        return () => {
            // Cleanup the map on unmount
            if (initialMap) {
                initialMap.setTarget(null);
            }
            if (myOverlay) {
                myOverlay.setPosition(undefined);
            }
        };
    }, []);

    const customControlToggle = (id) => {
        Array.from(document.getElementsByClassName('panel-show')).forEach((panel) => {
            if (panel.id !== id) {
                panel.classList.remove('panel-show');
                panel.classList.add('panel-hide');
            }
        });

        const panel = document.getElementById(id);
        if (panel && panel.classList.contains('panel-hide')) {
            panel.classList.remove('panel-hide');
            panel.classList.add('panel-show');
        }
        else if (panel && panel.classList.contains('panel-show')) {
            panel.classList.remove('panel-show');
            panel.classList.add('panel-hide');
        }
    }

    const panelCloseButtonToggle = (e) => {
        const panel = document.getElementById(e.currentTarget.parentElement.id);
        if (panel && panel.classList.contains('panel-hide')) {
            panel.classList.remove('panel-hide');
            panel.classList.add('panel-show');
        }
        else if (panel && panel.classList.contains('panel-show')) {
            panel.classList.remove('panel-show');
            panel.classList.add('panel-hide');
        }
    }

    const getWMSLayerConfig = (workspace, layer, title, name, visibility, cqlFilter, rule, geomType, lay_style, _opacity) => {
        title = typeof title !== 'undefined' ? title : false;
        name = typeof name !== 'undefined' ? name : '';
        visibility = typeof visibility !== 'undefined' ? visibility : false;
        cqlFilter = typeof cqlFilter !== 'undefined' ? cqlFilter : false;
        rule = typeof rule !== 'undefined' ? rule : false;
        geomType = typeof geomType !== 'undefined' ? geomType : '';
        lay_style = typeof lay_style !== 'undefined' ? lay_style : '';
        _opacity = typeof _opacity !== 'undefined' ? _opacity : 1;

        if (cqlFilter != false && cqlFilter != '' && cqlFilter != undefined) {
            return new ImageLayer({
                visible: visibility,
                source: new ImageWMS({
                    url: geoserverWMSURL,
                    params: {
                        'LAYERS': workspace + ':' + layer, 'STYLES': lay_style,
                        'cql_filter': cqlFilter
                    },
                    serverType: 'geoserver'
                }),
                opacity: _opacity,
                name: name,
                type: geomType,
                title: title != false ? getLayerTitle(workspace, layer, title, rule) : false
            });
        }
        else {
            return new ImageLayer({
                visible: visibility,
                source: new ImageWMS({
                    url: geoserverWMSURL,
                    params: {
                        'LAYERS': workspace + ':' + layer, 'STYLES': lay_style
                    },
                    serverType: 'geoserver'
                }),
                opacity: _opacity,
                name: name,
                type: geomType,
                title: title != false ? getLayerTitle(workspace, layer, title, rule) : false
            });
        }
    }

    const getTiledWMSLayerConfig = (workspace, layer, title, name, visibility, cqlFilter, rule, geomType, lay_style, _opacity) => {
        title = typeof title !== 'undefined' ? title : false;
        name = typeof name !== 'undefined' ? name : '';
        visibility = typeof visibility !== 'undefined' ? visibility : false;
        geomType = typeof geomType !== 'undefined' ? geomType : '';
        lay_style = typeof lay_style !== 'undefined' ? lay_style : '';
        _opacity = typeof _opacity !== 'undefined' ? _opacity : 1;

        return new TileLayer({
            visible: visibility,
            source: new TileWMS({
                url: geoserverWMSURL,
                params: {
                    'LAYERS': workspace + ':' + layer, 'TILED': true
                },
                serverType: 'geoserver'
            }),
            opacity: _opacity,
            name: name,
            type: geomType,
            title: title != false ? getLayerTitle(workspace, layer, title, rule) : false
        });
    }

    const getLayerTitle = (workspace, layer, title, rule) => {
        if (rule) {
            return "<img src='" + geoserverWMSURL + "?Service=WMS&REQUEST=GetLegendGraphic&VERSION=1.0.0&FORMAT=image/png&WIDTH=16&HEIGHT=16&LAYER=" + workspace + ":" + layer + "&rule=" + rule + "' /> " + title;
        }
        else {
            return "<img src='" + geoserverWMSURL + "?Service=WMS&REQUEST=GetLegendGraphic&VERSION=1.0.0&FORMAT=image/png&WIDTH=16&HEIGHT=16&LAYER=" + workspace + ":" + layer + "' /> " + title;
        }
    }

    const registerInfoEvent = (evt) => {
        //debugger;
        let coordinate = evt.coordinate;
        let viewResolution = /** @type {number} */ (initialMap.getView().getResolution());

        //document.getElementById('popup-content').innerHTML = '';

        if (popupContentRef.current) {
            popupContentRef.current.innerHTML = ''; // Clear previous content
        }

        let _layerGroup = initialMap.getLayers().item(1);
        let no_layers = _layerGroup.getLayers().get('length');
        // alert(no_layers);
        let url = new Array();
        let wmsSource = new Array();
        let layer_title = new Array();

        let i;
        for (i = 0; i < no_layers; i++) {
            let visibility = _layerGroup.getLayers().item(i).getVisible();
            if (visibility == true) {
                layer_title[i] = "btrt:" + _layerGroup.getLayers().item(i).get('name');

                wmsSource[i] = new ImageWMS({
                    url: geoserverWMSURL,
                    params: { 'LAYERS': layer_title[i] },
                    serverType: 'geoserver'
                });
                url[i] = wmsSource[i].getFeatureInfoUrl(coordinate, viewResolution, 'EPSG:4326', {
                    'INFO_FORMAT': 'application/json',
                    'FEATURE_COUNT': 50,
                    'QUERY_LAYERS': layer_title[i]
                });
                axios.get(url[i])
                .then((res) => { 
                  

                    if (res.status === 200) {
                        if (res.data.features.length > 0) {

                            let infoStr = "<div style='background: #3a3b3c;font-weight: bold;color: #fff;text-align: center;'>Feature Information</div>"
                                + "<div id='featureInfoPanel' class='carousel slide' data-ride='carousel' data-interval='false'>"
                                + "<div class='carousel-inner'>";

                            res.data.features.forEach((item, index) => {
                                let _props = item.properties;
                                let firstItemClass = index === 0 ? "active" : "";
                                let indexStr = "(" + (index + 1) + "/" + res.data.features.length + ")";

                                let layer_name = item.id.split('.')[0].toUpperCase();

                                let featureInfoStr = "<div class='carousel-item " + firstItemClass + "'>"
                                    + "<div>"
                                    + "<b style='text-align:center;display: block;'>" + layer_name + " " + indexStr + "</b></br>"
                                for (var key in _props) {
                                    if (_props.hasOwnProperty(key)) {
                                        featureInfoStr += "<b>" + key + "</b> : " + _props[key] + "</br>";
                                    }
                                }

                                featureInfoStr += "</div></div>";

                                infoStr += featureInfoStr;
                            });

                            infoStr += "</div>"
                                + "<a class='carousel-control-prev' href='#featureInfoPanel' role='button' data-slide='prev'>"
                                + "<span class='carousel-control-prev-icon' aria-hidden='true'></span>"
                                + "<span class='sr-only'>Previous</span>"
                                + "</a>"
                                + "<a class='carousel-control-next' href='#featureInfoPanel' role='button' data-slide='next'>"
                                + "<span class='carousel-control-next-icon' aria-hidden='true'></span>"
                                + "<span class='sr-only'>Next</span>"
                                + "</a>"
                                + "</div>";



                            popupContentRef.current.innerHTML = infoStr;
                        }
                        else {
                            closerRef.current.click();
                        }
                    }
                })
                .catch((error) => { 
                  console.error("Error fetching data:", error); 
                });
                /*axios.get(url[i]).then((res) => {

                    if (res.status === 200) {
                        if (res.data.features.length > 0) {

                            let infoStr = "<div style='background: #3a3b3c;font-weight: bold;color: #fff;text-align: center;'>Feature Information</div>"
                                + "<div id='featureInfoPanel' class='carousel slide' data-ride='carousel' data-interval='false'>"
                                + "<div class='carousel-inner'>";

                            res.data.features.forEach((item, index) => {
                                let _props = item.properties;
                                let firstItemClass = index === 0 ? "active" : "";
                                let indexStr = "(" + (index + 1) + "/" + res.data.features.length + ")";

                                let layer_name = item.id.split('.')[0].toUpperCase();

                                let featureInfoStr = "<div class='carousel-item " + firstItemClass + "'>"
                                    + "<div>"
                                    + "<b style='text-align:center;display: block;'>" + layer_name + " " + indexStr + "</b></br>"
                                for (var key in _props) {
                                    if (_props.hasOwnProperty(key)) {
                                        featureInfoStr += "<b>" + key + "</b> : " + _props[key] + "</br>";
                                    }
                                }

                                featureInfoStr += "</div></div>";

                                infoStr += featureInfoStr;
                            });

                            infoStr += "</div>"
                                + "<a class='carousel-control-prev' href='#featureInfoPanel' role='button' data-slide='prev'>"
                                + "<span class='carousel-control-prev-icon' aria-hidden='true'></span>"
                                + "<span class='sr-only'>Previous</span>"
                                + "</a>"
                                + "<a class='carousel-control-next' href='#featureInfoPanel' role='button' data-slide='next'>"
                                + "<span class='carousel-control-next-icon' aria-hidden='true'></span>"
                                + "<span class='sr-only'>Next</span>"
                                + "</a>"
                                + "</div>";



                            popupContentRef.current.innerHTML = infoStr;
                        }
                        else {
                            closerRef.current.click();
                        }
                    }
                });*/

                myOverlay.setPosition(coordinate);
            }
        }
    }

    /*const getWFSLayers = async () => {
        try {
          const response = await axios.get("https://geoserver01.haketech.com/geoserver/ows", {
            params: {
              service: "WFS",
              version: "2.0.0",
              request: "GetCapabilities",
            },
          });
      
          // Parse XML Response
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(response.data, "text/xml");
      
          // Extract layer names
          const layers = Array.from(xmlDoc.getElementsByTagName("FeatureType"))
            .map((layer) => layer.getElementsByTagName("Name")[0].textContent);
      
          console.log("Supported WFS Layers:", layers);
        } catch (error) {
          console.error("Error fetching WFS layers:", error);
        }
      };*/

    const getLayersForQueryBuilder = () => {
        debugger;
        const getLayerUrl = "https://geoserver01.haketech.com/geoserver/btrt/wfs?request=getCapabilities";

        axios.get(getLayerUrl).then((res) => {
            if (res.status === 200) {
                //let layers = [];
                const parser = new DOMParser();
                const xmlDoc = parser.parseFromString(res.data, "text/xml");
            
                const layers = Array.from(xmlDoc.getElementsByTagName("FeatureType")).map((layer) => ({
                    name: layer.getElementsByTagName("Name")[0].textContent,
                    title: layer.getElementsByTagName("Title")[0]?.textContent || layer.getElementsByTagName("Name")[0].textContent, // Fallback to Name if Title is missing
                }));
    
                setQBTargetLayer((prevState) => {
                    return ({ ...prevState, layerList: layers });
                });
                setQBRefLayer((prevState) => {
                    return ({ ...prevState, layerList: layers });
                });
            }
        });
    }

    const getDistinctValueForLOV = (layerName, attribute, listName) => {

        const queryURL = "https://geoserver01.haketech.com/geoserver/btrt/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=" + layerName + "&propertyName=" + attribute + "&sortBy=" + attribute + "&outputFormat=application/json";

        let listOfValues = [];
        axios.get(queryURL).then((res) => {
            if (res.status === 200) {
                res.data.features.map((item) => {
                    if (listOfValues.filter(x => x.name === Object.values(item.properties)[0]).length === 0) {
                        listOfValues.push({ name: Object.values(item.properties)[0], value: Object.values(item.properties)[0] });
                    }
                });

                setBasicQuery((prevState) => {
                    return ({ ...prevState, querySelects: { ...prevState.querySelects, [listName]: listOfValues, selectedGP: '' } });
                });
            }
        });
    }

    const basicQueryOnChange = (e) => {
        let value = e.target.value;
        if (value === "")
            return;

        setBasicQuery((prevState) => {
            return ({ ...prevState, selectectBasicQuery: value, queryInputs: [''], querySelects: { ...prevState.querySelects, selectedGP: '', selectedDistrict: '', selectedActivityGroup: '', selectedActivity: '' } });
        });

        setQBResults((prevState) => {
            return ({ ...prevState, queryStatus: '', queryLoader: false });
        });
    }

    const basicQueryInputChange = (attr_name) => (e) => {
        let value = e.target.value;
        // if (value === "")
        //     return;

        setBasicQuery((prevState) => {
            return ({ ...prevState, queryInputs: [value] });
        });
    }

    const basicQuerySelectChange = (selectedAttr) => (e) => {
        let value = e.target.value;
        if (value === "")
            return;

        setBasicQuery((prevState) => {
            return ({ ...prevState, querySelects: { ...prevState.querySelects, [selectedAttr]: value } });
        });
    }

    const executeBasicQuery = (e) => {

        if (BasicQuery.selectectBasicQuery === "") {
            setQBResults((prevState) => {
                return ({ ...prevState, queryStatus: "Please select a Predefined Query to proceed", queryLoader: false });
            });
        }
        else {

            setQBResults((prevState) => {
                return ({ ...prevState, queryLoader: true });
            });

            let queryURL = "";

            let gp_name = BasicQuery.querySelects.selectedGP;
            let district_name = BasicQuery.querySelects.selectedDistrict;
            let activity_group = BasicQuery.querySelects.selectedActivityGroup;
            let activity_name = BasicQuery.querySelects.selectedActivity;
            let actvityGroupFilter = "", actvityFilter = "";
            if (activity_name !== "") {
                actvityFilter = "AND activity='" + activity_name + "'";
            }
            if (activity_group !== "") {
                actvityGroupFilter = "AND activity_group='" + activity_group + "'";
            }

            if (BasicQuery.selectectBasicQuery === "WPInsideGP") {
                queryURL = "http://20.205.116.37/geoserver/GISDB/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=GISDB:hp_gp_work_plans&outputFormat=application/json&CQL_FILTER=INTERSECTS(geom, collectGeometries(queryCollection('GISDB:gp_vw', 'geom', 'gp_name=''" + gp_name + "'''))) AND grampanchayat='" + gp_name + "'" + actvityGroupFilter + actvityFilter;
            }
            else if (BasicQuery.selectectBasicQuery === "WPOutsideGP") {
                queryURL = "http://20.205.116.37/geoserver/GISDB/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=GISDB:hp_gp_work_plans&outputFormat=application/json&CQL_FILTER=DISJOINT(geom, collectGeometries(queryCollection('GISDB:gp_vw', 'geom', 'gp_name=''" + gp_name + "'''))) AND grampanchayat='" + gp_name + "'" + actvityGroupFilter + actvityFilter;
            }
            else if (BasicQuery.selectectBasicQuery === "WPInsideDist") {
                queryURL = "http://20.205.116.37/geoserver/GISDB/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=GISDB:hp_gp_work_plans&outputFormat=application/json&CQL_FILTER=INTERSECTS(geom, collectGeometries(queryCollection('GISDB:district_vw', 'geom', 'location=''" + district_name + "'''))) AND district='" + district_name + "'" + actvityGroupFilter + actvityFilter;
            }
            else if (BasicQuery.selectectBasicQuery === "WPOutsideDist") {
                queryURL = "http://20.205.116.37/geoserver/GISDB/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=GISDB:hp_gp_work_plans&outputFormat=application/json&CQL_FILTER=DISJOINT(geom, collectGeometries(queryCollection('GISDB:district_vw', 'geom', 'location=''" + district_name + "'''))) AND district='" + district_name + "'" + actvityGroupFilter + actvityFilter;
            }
            // else if (BasicQuery.selectectBasicQuery === "WPUsingActivity") {
            //     let activity_name = BasicQuery.querySelects.selectedActivity;
            //     queryURL = "http://20.205.116.37/geoserver/GISDB/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=GISDB:hp_gp_work_plans&outputFormat=application/json&CQL_FILTER=activity='" + activity_name + "'";
            // }

            axios.get(queryURL).then((res) => {
                if (res.status === 200) {
                    processQueryResult(res);
                }
            });
        }
    }

    const resetBasicQuery = (e) => {
        initialMap.removeLayer(QBResults.queryLayer);

        if (QBResults.recordCnt)
            $("#queryResultTable").dataTable().fnDestroy();

        setBasicQuery((prevState) => {
            return ({ ...prevState, selectectBasicQuery: '', queryInputs: [''], querySelects: { ...prevState.querySelects, selectedGP: '', selectedDistrict: '', selectedActivityGroup: '', selectedActivity: '' } });
        });

        setQBResults((prevState) => {
            return ({ ...prevState, queryStatus: '', recordCnt: 0, queryLayer: null, queryResult: [], queryLoader: false });
        });

        const panel = document.getElementById("queryBuilderResult");
        if (panel && panel.classList.contains('panel-show')) {
            panel.classList.remove('panel-show');
            panel.classList.add('panel-hide');
        }
    }

    const targetLayerOnChange = (e) => {
        let value = e.target.value;

        setQBTargetLayer((prevState) => {
            return ({ ...prevState, selectedLayer: value, attrList: [], selectedAttr: '', selectedAttrType: '', operatorList: [], selectedOpr: '', attrValue: '' });
        });

        setQBResults((prevState) => {
            return ({ ...prevState, queryStatus: '', queryLoader: false });
        });

        if (value === "")
            return;

        const getLayerAttributesUrl = "https://geoserver01.haketech.com/geoserver/btrt/wfs?service=WFS&request=DescribeFeatureType&version=1.0.0&typeName=" + value;

        axios.get(getLayerAttributesUrl).then((res) => {
            if (res.status === 200) {
                let attrs = [];
                $(res.data).find('xsd\\:sequence').each(function (i, element) {

                    $(this).find('xsd\\:element').each(function () {
                        let name = $(this).attr('name');
                        let type = $(this).attr('type');
                        if (name != 'geom' && name != 'the_geom' && !type.includes('gml:') && type != 'xsd:dateTime') {
                            attrs.push({ type: type, name: name })
                        }
                    });
                });

                setQBTargetLayer((prevState) => {
                    return ({ ...prevState, attrList: attrs });
                });
            }
        });
    }

    const targetLayerAttrOnChange = (e) => {
        let type = e.target.value;
        let value = e.target[e.target.selectedIndex].text;
        if (type === "" || value === "") {
            setQBTargetLayer((prevState) => {
                return ({ ...prevState, selectedAttr: '', selectedAttrType: '', attrValue: '', operatorList: [], selectedOpr: '' });
            });
            return;
        }
        setQBTargetLayer((prevState) => {
            return ({
                ...prevState, selectedAttr: value,
                selectedAttrType: (type === "xsd:string" ? 'string' : 'numeric'), attrValue: '',
                operatorList: (type === "xsd:string" ? operators.string : operators.numeric), selectedOpr: ''
            });
        });
    }

    const targetLayerOprOnChange = (e) => {
        let value = e.target.value;
        // if (value === "")
        //     return;
        setQBTargetLayer((prevState) => {
            return ({ ...prevState, selectedOpr: value });
        });
    }

    const targetLayerAttrValOnChange = (e) => {
        let value = e.target.value;
        // if (value === "")
        //     return;
        setQBTargetLayer((prevState) => {
            return ({ ...prevState, attrValue: value });
        });
    }

    const spatialFilterOnChange = (e) => {

        if (e.target.id === "spatialFilterSwitch") {
            setSpatialFilter((prevState) => {
                return ({ ...prevState, enableSpatialFilter: e.target.checked });
            });
        }
        else if (e.target.id === "spatialFilterLayer") {
            setSpatialFilter((prevState) => {
                return ({ ...prevState, enableReferenceLayer: e.target.checked, enableAOI: false });
            });
        }
        else if (e.target.id === "spatialFilterAOI") {
            setSpatialFilter((prevState) => {
                return ({ ...prevState, enableAOI: e.target.checked, enableReferenceLayer: false });
            });
        }
        else if (e.target.id === "spatialOpr") {
            setSpatialFilter((prevState) => {
                return ({ ...prevState, selectedOpr: e.target.value });
            });
        }
        else if (e.target.id === "distanceValue") {
            setSpatialFilter((prevState) => {
                return ({ ...prevState, distanceValue: e.target.value });
            });
        }
        else if (e.target.id === "distanceUnit") {
            setSpatialFilter((prevState) => {
                return ({ ...prevState, selectedUnit: e.target.value });
            });
        }
    }

    const refLayerOnChange = (e) => {
        let value = e.target.value;

        setQBRefLayer((prevState) => {
            return ({ ...prevState, selectedLayer: value, attrList: [], selectedAttr: '', selectedAttrType: '', operatorList: [], selectedOpr: '', attrValue: '' });
        });

        setQBResults((prevState) => {
            return ({ ...prevState, queryStatus: '', queryLoader: false });
        });

        if (value === "")
            return;

        const getLayerAttributesUrl = "https://geoserver01.haketech.com/geoserver/btrt/wfs?service=WFS&request=DescribeFeatureType&version=1.0.0&typeName=" + value;

        axios.get(getLayerAttributesUrl).then((res) => {
            if (res.status === 200) {
                let attrs = [];
                $(res.data).find('xsd\\:sequence').each(function (i, element) {

                    $(this).find('xsd\\:element').each(function () {
                        let name = $(this).attr('name');
                        let type = $(this).attr('type');
                        if (name != 'geom' && name != 'the_geom' && !type.includes('gml:') && type != 'xsd:dateTime') {
                            attrs.push({ type: type, name: name })
                        }
                    });
                });

                setQBRefLayer((prevState) => {
                    return ({ ...prevState, attrList: attrs });
                });
            }
        });
    }

    const refLayerAttrOnChange = (e) => {
        let type = e.target.value;
        let value = e.target[e.target.selectedIndex].text;
        if (type === "" || value === "") {
            setQBRefLayer((prevState) => {
                return ({ ...prevState, selectedAttr: '', selectedAttrType: '', attrValue: '', operatorList: [], selectedOpr: '' });
            });
            return;
        }
        setQBRefLayer((prevState) => {
            return ({
                ...prevState, selectedAttr: value,
                selectedAttrType: (type === "xsd:string" ? 'string' : 'numeric'), attrValue: '',
                operatorList: (type === "xsd:string" ? operators.string : operators.numeric), selectedOpr: ''
            });
        });
    }

    const refLayerOprOnChange = (e) => {
        let value = e.target.value;
        // if (value === "")
        //     return;
        setQBRefLayer((prevState) => {
            return ({ ...prevState, selectedOpr: value });
        });
    }

    const refLayerAttrValOnChange = (e) => {
        let value = e.target.value;
        // if (value === "")
        //     return;
        setQBRefLayer((prevState) => {
            return ({ ...prevState, attrValue: value });
        });
    }

    const handleQueryValidation = () => {
        let formErrors = {};
        let isValid = true;
        setQueryFormErrors(formErrors);

        if (QBTargetLayer.selectedLayer === '') {
            formErrors["targetLayerErr"] = "Required";
            isValid = false;
        }
        if (QBTargetLayer.selectedAttr !== '' && QBTargetLayer.selectedAttr !== 'Select') {
            if (QBTargetLayer.selectedOpr === '') {
                formErrors["targetLayerOprErr"] = "Required";
                isValid = false;
            }
            if (QBTargetLayer.attrValue === '') {
                formErrors["targetLayerValErr"] = "Required";
                isValid = false;
            }
        }
        if (SpatialFilter.enableSpatialFilter) {

            if (SpatialFilter.selectedOpr === '') {
                formErrors["spatialOprErr"] = "Required";
                isValid = false;
            }
            else if (SpatialFilter.selectedOpr === 'DWITHIN' || SpatialFilter.selectedOpr === 'BEYOND') {
                if (SpatialFilter.distanceValue === '') {
                    formErrors["spatialOprDistErr"] = "Required";
                    isValid = false;
                }
                if (SpatialFilter.selectedUnit === '') {
                    formErrors["spatialOprDistUnitErr"] = "Required";
                    isValid = false;
                }
            }

            if (!SpatialFilter.enableReferenceLayer && !SpatialFilter.enableAOI) {
                formErrors["spatialFilterTypeErr"] = "Required";
                isValid = false;
            }

            if (SpatialFilter.enableReferenceLayer) {

                if (QBRefLayer.selectedLayer === '') {
                    formErrors["refLayerErr"] = "Required";
                    isValid = false;
                }
                if (QBRefLayer.selectedAttr !== '' && QBRefLayer.selectedAttr !== 'Select') {
                    if (QBRefLayer.selectedOpr === '') {
                        formErrors["refLayerOprErr"] = "Required";
                        isValid = false;
                    }
                    if (QBRefLayer.attrValue === '') {
                        formErrors["refLayerValErr"] = "Required";
                        isValid = false;
                    }
                }
            }

            if (SpatialFilter.enableAOI) {

                if (!AOI.aoiType && !AOI.aoiGeom) {
                    formErrors["aoiGeom"] = "Required";
                    isValid = false;
                }
            }
        }

        setQueryFormErrors(formErrors);

        return isValid;
    }

    const drawAreaOfInterest = (e) => {

        let drawType = ''
        if (AOI.draw) {
            initialMap.removeInteraction(AOI.draw);
        }

        let geometryFunction = null;
        if (e.currentTarget.id === 'drawPoint')
            drawType = 'Point';
        else if (e.currentTarget.id === 'drawLine')
            drawType = 'LineString';
        else if (e.currentTarget.id === 'drawPolygon')
            drawType = 'Polygon';
        else if (e.currentTarget.id === 'drawCircle')
            drawType = 'Circle';
        else if (e.currentTarget.id === 'drawBox') {
            drawType = 'Circle';
            geometryFunction = createBox();
        }
        else if (e.currentTarget.id === 'clear') {
            if (AOI.drawLayer)
                AOI.drawLayer.getSource().clear();
            setAOI((prevState) => {
                return ({ ...prevState, aoiType: '', draw: null, aoiGeom: null, status: '' });
            });
            return;
        }

        let drawSrc = null;
        if (AOI.drawLayer === null) {
            drawSrc = new VectorSource({ wrapX: false });
            const drawLyr = new VectorLayer({
                source: drawSrc,
                name: 'drawLayer'
            });
            initialMap.addLayer(drawLyr);
            setAOI((prevState) => {
                return ({ ...prevState, drawSource: drawSrc, drawLayer: drawLyr, status: '' });
            })
        }
        else {
            AOI.drawLayer.getSource().clear();
            drawSrc = AOI.drawSource;
        }
        let draw = new Draw({
            source: drawSrc,
            type: drawType,
            geometryFunction: geometryFunction
        });
        initialMap.addInteraction(draw);

        draw.on('drawend', function (evt) {
            var feature = evt.feature;
            var coords = feature.getGeometry();
            var format = new WKT();
            var wkt = format.writeGeometry(coords);
            setAOI((prevState) => {
                return ({ ...prevState, aoiType: drawType, draw: draw, aoiGeom: wkt, status: 'AOI Geometry is captured' });
            });
            initialMap.removeInteraction(draw);
        });
    }

    const executeQuery = () => {

        setQBResults((prevState) => {
            return ({ ...prevState, queryStatus: '', queryLoader: false });
        });

        if (handleQueryValidation()) {


            setQBResults((prevState) => {
                return ({ ...prevState, queryLoader: true });
            });

            let targetSelVal = QBTargetLayer.attrValue;
            if (QBTargetLayer.selectedAttrType === "string" && QBTargetLayer.selectedOpr.includes("LIKE"))
                targetSelVal = `'%${targetSelVal}%'`;
            else if (QBTargetLayer.selectedAttrType === "string")
                targetSelVal = `'${targetSelVal}'`;

            let targetLayerFilter = `${QBTargetLayer.selectedAttr} ${QBTargetLayer.selectedOpr} ${targetSelVal}`;
            if (QBTargetLayer.selectedAttr === '')
                targetLayerFilter = '1=1'; //Incase no attribute is selected for Target layer, set 1=1

            let refLayerFilter = "";
            let aoiFilter = "";

            if (SpatialFilter.enableSpatialFilter) {

                if (SpatialFilter.enableReferenceLayer) {

                    let refSelVal = QBRefLayer.attrValue;
                    // if (QBRefLayer.selectedOpr === "LIKE" && QBRefLayer.selectedAttrType === "string")
                    //     refSelVal = `''%${refSelVal}%''`;
                    // else if (QBRefLayer.selectedOpr === "=" && QBRefLayer.selectedAttrType === "string")
                    //     refSelVal = `''${refSelVal}''`;

                    if (QBRefLayer.selectedAttrType === "string" && QBRefLayer.selectedOpr.includes("LIKE"))
                        refSelVal = `''%${refSelVal}%''`;
                    else if (QBRefLayer.selectedAttrType === "string")
                        refSelVal = `''${refSelVal}''`;

                    let refLayerAttrFilter = `${QBRefLayer.selectedAttr} ${QBRefLayer.selectedOpr} ${refSelVal}`;
                    if (QBRefLayer.selectedAttr === '')
                        refLayerAttrFilter = 'INCLUDE'; //Incase no attribute is selected for Reference layer, set INVALID

                    let distanceFilter = '';
                    if (SpatialFilter.selectedOpr === 'DWITHIN' || SpatialFilter.selectedOpr === 'BEYOND') {
                        distanceFilter = `, ${SpatialFilter.distanceValue}, ${SpatialFilter.selectedUnit}`;
                    }

                    refLayerFilter = ` AND ${SpatialFilter.selectedOpr}(geom, collectGeometries(queryCollection('${QBRefLayer.selectedLayer}', 'geom', '${refLayerAttrFilter}'))${distanceFilter})`;
                    //console.log(refLayerFilter);

                }
                else if (SpatialFilter.enableAOI) {

                    let distanceFilter = '';
                    if (SpatialFilter.selectedOpr === 'DWITHIN' || SpatialFilter.selectedOpr === 'BEYOND') {
                        distanceFilter = `, ${SpatialFilter.distanceValue}, ${SpatialFilter.selectedUnit}`;
                    }

                    aoiFilter = ` AND ${SpatialFilter.selectedOpr}(geom, ${AOI.aoiGeom}${distanceFilter})`;
                    //console.log(aoiFilter);
                }
            }

            let queryURL = `${geoserverWFSDataURL}&request=GetFeature&typeName=${QBTargetLayer.selectedLayer}&CQL_FILTER=${targetLayerFilter}${refLayerFilter}${aoiFilter}&outputFormat=application/json`;
            //console.log(queryURL);

            axios.get(queryURL).then((res) => {
                if (res.status === 200) {
                    processQueryResult(res);
                }
                else {
                    setQBResults((prevState) => {
                        return ({ ...prevState, queryStatus: "Error in executing Query", queryLoader: false });
                    });
                }
            }).catch(function (error) {
                setQBResults((prevState) => {
                    return ({ ...prevState, queryStatus: "Error in executing Query", queryLoader: false });
                });
            });
        }
    }

    const resetQuery = function () {

        initialMap.removeLayer(QBResults.queryLayer);

        if (QBResults.recordCnt)
            $("#queryResultTable").dataTable().fnDestroy();

        setQBTargetLayer((prevState) => {
            return ({ ...prevState, selectedLayer: '', attrList: [], selectedAttr: '', selectedAttrType: '', operatorList: [], selectedOpr: '', attrValue: '' });
        });

        setSpatialFilter((prevState) => {
            return ({ ...prevState, enableSpatialFilter: false, enableReferenceLayer: false, enableAOI: false, selectedOpr: '', distanceValue: '', selectedUnit: '' });
        });

        setQBRefLayer((prevState) => {
            return ({ ...prevState, selectedLayer: '', attrList: [], selectedAttr: '', selectedAttrType: '', operatorList: [], selectedOpr: '', attrValue: '' });
        });

        if (AOI.drawLayer)
            AOI.drawLayer.getSource().clear();
        setAOI((prevState) => {
            return ({ ...prevState, aoiType: '', aoiGeom: '', draw: null, status: '' });
        });

        setQBResults((prevState) => {
            return ({ ...prevState, queryStatus: '', recordCnt: 0, queryLayer: null, queryResult: [], queryLoader: false });
        });

        setQueryFormErrors({});
    }

    const processQueryResult = (res) => {
        if (res.data.totalFeatures > 0) {

            //Add Query Output to Map
            if (QBResults.queryLayer)
                initialMap.removeLayer(QBResults.queryLayer);

            const querySource = new VectorSource({
                features: new GeoJSON().readFeatures(res.data),
            });
            const queryLayer = new VectorLayer({
                source: querySource,
                style: queryOutputStyle,
                name: "Query Layer"
            });

            initialMap.addLayer(queryLayer);

            zoomTofeature(querySource.getExtent());

            //Show Query Results
            const panel = document.getElementById("queryBuilderResult");
            if (panel && panel.classList.contains('panel-hide')) {
                panel.classList.remove('panel-hide');
                panel.classList.add('panel-show');
            }

            if (QBResults.recordCnt)
                $("#queryResultTable").dataTable().fnDestroy();

            setQBResults((prevState) => {
                return ({ ...prevState, queryStatus: "Query executed successfully", recordCnt: res.data.totalFeatures, queryLayer: queryLayer, queryResult: res.data.features, queryLoader: false });
            });

            let queryResultTable = $('#queryResultTable').DataTable({
                responsive: true,
                searching: false,
                lengthChange: false,
                info: false,
                paging: false,
                pageLength: 150,
                scrollX: true,
                scrollY: 150,
                scrollCollapse: true,
                fixedHeader: {
                    header: true,
                },
            });

            $('#queryResultTable tbody').off('click').on('click', 'tr', function () {
                var data = queryResultTable.row(this).data();
                initialMap.getLayers().forEach(function (el) {
                    if (el.get('name') === 'Query Layer') {
                        var features = el.getSource().getFeatures();
                        for (var i = 0; i < features.length; i++) {
                            if (features[i].getProperties().id == data[0]) {
                                features[i].setStyle(queryOutputHighlightStyle);
                                //selectedFeature = features[i];
                                var featureExtent = features[i].getGeometry().getExtent();
                                if (featureExtent) {
                                    zoomTofeature(featureExtent);
                                }
                            }
                            else {
                                features[i].setStyle();
                            }
                        }
                    }
                })
            });
        }
        else {
            setQBResults((prevState) => {
                return ({ ...prevState, queryStatus: "No records found", recordCnt: 0, queryLoader: false });
            });
            if (QBResults.recordCnt)
                $("#queryResultTable").dataTable().fnDestroy();
        }

    }

    const renderSuggestions = () => {
        const { suggestions } = this.state;
        if (suggestions.length === 0) {
            return null;
        }
        return (
            <ul>
                {suggestions.map(city => <li key={city} onClick={(e) => this.suggestionSelected(city)}>{city}</li>)}
            </ul>
        )
    }

    const initMeasureTool = () => {

        if (measureParams.draw) {
            initialMap.removeInteraction(measureParams.draw);
        }

        let measureSrc = null;

        if (measureParams.measureLayer === null) {
            measureSrc = new VectorSource();
            const measureLyr = new VectorLayer({
                source: measureSrc,
                name: 'measureLayer',
                style: function (feature) {
                    return styleFunction(feature, measureParams.showSegments);
                },
            });
            initialMap.addLayer(measureLyr);
            setMeasureParams((prevState) => {
                return ({ ...prevState, measureSource: measureSrc, measureLayer: measureLyr });
            });
        }
        else {
            measureParams.measureLayer.getSource().clear();
            measureSrc = measureParams.measureSource;
        }

        let modify = new Modify({ source: measureSrc, style: measureParams.modifyStyle });
        setMeasureParams((prevState) => {
            return ({ ...prevState, modify: modify });
        });
        initialMap.addInteraction(modify);

    }

    const measureToolAction = (e) => {

        if (measureParams.draw) {
            initialMap.removeInteraction(measureParams.draw);
            measureParams.measureSource.clear();
        }
        let measureType = ''

        if (e.currentTarget.id === 'measureLine')
            measureType = 'LineString';
        else if (e.currentTarget.id === 'measurePolygon')
            measureType = 'Polygon';
        else if (e.currentTarget.id === 'clearMeasure') {
            if (measureParams.measureLayer)
                measureParams.measureLayer.getSource().clear();

            initialMap.removeInteraction(measureParams.draw);
            return;
        }

        const activeTip = 'Click to continue drawing the ' + (measureType === 'Polygon' ? 'polygon' : 'line');
        const idleTip = 'Click to start measuring';
        let tip = idleTip;

        let draw = new Draw({
            source: measureParams.measureSource,
            type: measureType,
            style: function (feature) {
                return styleFunction(feature, measureParams.showSegments, measureType, tip);
            },
        });
        draw.on('drawstart', function () {
            if (measureParams.clearPrevious) {
                measureParams.measureSource.clear();
            }
            measureParams.modify.setActive(false);
            tip = activeTip;
        });
        draw.on('drawend', function () {
            measureParams.modifyStyle.setGeometry(measureParams.tipPoint);
            measureParams.modify.setActive(true);
            initialMap.once('pointermove', function () {
                measureParams.modifyStyle.setGeometry();
            });
            tip = idleTip;
        });

        measureParams.modify.setActive(true);
        initialMap.addInteraction(draw);

        setMeasureParams((prevState) => {
            return ({ ...prevState, measureType: measureType, draw: draw });
        });
    }

    const formatLength = function (line) {
        const length = getLength(line);
        let output;
        if (length > 100) {
            output = Math.round((length / 1000) * 100) / 100 + ' km';
        } else {
            output = Math.round(length * 100) / 100 + ' m';
        }
        return output;
    };

    const formatArea = function (polygon) {
        const area = getArea(polygon);
        let output;
        if (area > 10000) {
            output = Math.round((area / 1000000) * 100) / 100 + ' km\xB2';
        } else {
            output = Math.round(area * 100) / 100 + ' m\xB2';
        }
        return output;
    };

    function styleFunction(feature, segments, measureType, tip) {
        const segmentStyles = [measureParams.segmentStyle];
        const styles = [measureParams.style];
        const geometry = feature.getGeometry();
        const type = geometry.getType();
        let point, label, line;
        if (!measureType || measureType === type) {
            if (type === 'Polygon') {
                point = geometry.getInteriorPoint();
                label = formatArea(geometry);
                line = new LineString(geometry.getCoordinates()[0]);
            } else if (type === 'LineString') {
                point = new Point(geometry.getLastCoordinate());
                label = formatLength(geometry);
                line = geometry;
            }
        }
        if (segments && line) {
            let count = 0;
            line.forEachSegment(function (a, b) {
                const segment = new LineString([a, b]);
                const label = formatLength(segment);
                if (segmentStyles.length - 1 < count) {
                    segmentStyles.push(measureParams.segmentStyle.clone());
                }
                const segmentPoint = new Point(segment.getCoordinateAt(0.5));
                segmentStyles[count].setGeometry(segmentPoint);
                segmentStyles[count].getText().setText(label);
                styles.push(segmentStyles[count]);
                count++;
            });
        }
        if (label) {
            measureParams.labelStyle.setGeometry(point);
            measureParams.labelStyle.getText().setText(label);
            styles.push(measureParams.labelStyle);
        }
        if (
            tip &&
            type === 'Point' &&
            !measureParams.modify.getOverlay().getSource().getFeatures().length
        ) {
            setMeasureParams((prevState) => {
                return ({ ...prevState, tipPoint: geometry });
            })
            measureParams.tipStyle.getText().setText(tip);
            styles.push(measureParams.tipStyle);
        }
        return styles;
    }

    const initSwipeTool = () => {
        let layers = [];
        layers.push({ name: 'GISDB:L1C_T43RGQ_A007681_2016', title: 'L1C_T43RGQ_A007681_2016', url: geoserverWMSURL });
        layers.push({ name: 'GISDB:L1C_T43RGQ_A024870_2021', title: 'L1C_T43RGQ_A024870_2021', url: geoserverWMSURL });
        layers.push({ name: 'GISDB:TCI_2016', title: 'TCI_2016', url: geoserverWMSURL });
        layers.push({ name: 'GISDB:TCI_2021', title: 'TCI_2021', url: geoserverWMSURL });

        setSwipeLayer((prevState) => {
            return ({ ...prevState, swipeLayersList: layers });
        });
    }

    const swipeLayerOnChange = (e) => {

        let layerType = e.target.id;
        let value = e.target.value;
        if (value === "")
            return;

        let layerDetails = swipeLayer.swipeLayersList.find((item) => {
            return item.name === value;
        });

        if (layerType === "leftLayer") {
            setSwipeLayer((prevState) => {
                return ({ ...prevState, selectedLeftLayer: layerDetails });
            });

        }
        else if (layerType === "rightLayer") {
            setSwipeLayer((prevState) => {
                return ({ ...prevState, selectedRightLayer: layerDetails });
            });
        }
    }

    const swipeLayerExecute = (e) => {
        let btnType = e.target.id;

        if (btnType === "btnEnableSwipe") {
            if (swipeLayer.leftLayer)
                initialMap.removeLayer(swipeLayer.leftLayer);
            if (swipeLayer.rightLayer)
                initialMap.removeLayer(swipeLayer.rightLayer);

            if (swipeLayer.swipeControl) {
                swipeLayer.swipeControl.removeLayers();
                initialMap.removeControl(swipeLayer.swipeControl);
            }

            let leftLyr = new TileLayer({
                source: new TileWMS({
                    url: swipeLayer.selectedLeftLayer.url,
                    params: {
                        'LAYERS': swipeLayer.selectedLeftLayer.name, 'TILED': true
                    },
                    serverType: 'geoserver'
                }),
                title: swipeLayer.selectedLeftLayer.title
            });
            initialMap.addLayer(leftLyr);

            let rightLyr = new TileLayer({
                source: new TileWMS({
                    url: swipeLayer.selectedRightLayer.url,
                    params: {
                        'LAYERS': swipeLayer.selectedRightLayer.name, 'TILED': true
                    },
                    serverType: 'geoserver'
                }),
                title: swipeLayer.selectedRightLayer.title
            });
            initialMap.addLayer(rightLyr);

            // rightLyr.on('prerender', function (event) {
            //     const ctx = event.context;
            //     const mapSize = map.getSize();
            //     const width = mapSize[0] * (50 / 100);
            //     const tl = getRenderPixel(event, [width, 0]);
            //     const tr = getRenderPixel(event, [mapSize[0], 0]);
            //     const bl = getRenderPixel(event, [width, mapSize[1]]);
            //     const br = getRenderPixel(event, mapSize);

            //     ctx.save();
            //     ctx.beginPath();
            //     ctx.moveTo(tl[0], tl[1]);
            //     ctx.lineTo(bl[0], bl[1]);
            //     ctx.lineTo(br[0], br[1]);
            //     ctx.lineTo(tr[0], tr[1]);
            //     ctx.closePath();
            //     ctx.clip();
            // });

            // rightLyr.on('postrender', function (event) {
            //     const ctx = event.context;
            //     ctx.restore();
            // });

            var swipeCtrl = new olcontrolSwipe();
            initialMap.addControl(swipeCtrl);
            swipeCtrl.addLayer(leftLyr);
            swipeCtrl.addLayer(rightLyr, true);

            setSwipeLayer((prevState) => {
                return ({ ...prevState, leftLayer: leftLyr, rightLayer: rightLyr, swipeEnableFlag: true, swipeControl: swipeCtrl });
            });

        }
        else if (btnType === "btnDisableSwipe") {

            if (swipeLayer.leftLayer)
                initialMap.removeLayer(swipeLayer.leftLayer);
            if (swipeLayer.rightLayer)
                initialMap.removeLayer(swipeLayer.rightLayer);

            if (swipeLayer.swipeControl) {
                swipeLayer.swipeControl.removeLayers();
                initialMap.removeControl(swipeLayer.swipeControl);
            }

            setSwipeLayer((prevState) => {
                return ({ ...prevState, selectedLeftLayer: null, selectedRightLayer: null, leftLayer: null, rightLayer: null, swipeEnableFlag: false, swipeControl: null });
            });
        }


    }

    const editableLayerOnChange = (e) => {
        let value = e.target.value;

        if (EditFeature.editVectorLayer)
            initialMap.removeLayer(EditFeature.editVectorLayer);

        var style = new Style({
            fill: new Fill({
                color: 'rgba(255, 255, 255, 0.1)'
            }),
            stroke: new Stroke({
                color: '#ffcc33',
                width: 3
            }),

            image: new Circle({
                radius: 4,
                fill: new Fill({
                    color: '#ffcc33'
                })
            })
        });

        var url = EditFeature.editWFSService + "&version=1.1.0&request=GetFeature&typeName=" + value + "&outputFormat=application/json";

        var wfsLayer = new VectorLayer({
            title: 'WFS Layer',
            source: new VectorSource({
                url: url,
                format: new GeoJSON()
            }),
            style: style
        });

        initialMap.addLayer(wfsLayer);

        var highlightStyle = new Style({
            fill: new Fill({
                color: 'rgba(255,255,255,0.7)',
            }),
            stroke: new Stroke({
                color: '#3399CC',
                width: 3,
            }),
            image: new Circle({
                radius: 4,
                fill: new Fill({
                    color: '#3399CC'
                })
            })
        });

        var featureOverlay = new VectorLayer({
            title: 'editSelectedFeature',
            source: new VectorSource(),
            map: initialMap,
            style: highlightStyle
        });

        setEditFeature((prevState) => {
            return ({ ...prevState, selectedEditLayerName: value, editVectorLayer: wfsLayer, editSelectedFeature: featureOverlay, editStatus: 'Edit Layer Loaded' });
        });
    }

    const selectEditFeature = (e) => {

        //initialMap.un('singleclick', registerInfoEvent);

        myOverlay.setPosition(undefined);

        if (EditFeature.modifyInteraction) {
            initialMap.removeInteraction(EditFeature.modifyInteraction);
        }
        if (EditFeature.snapEditInteraction) {
            initialMap.removeInteraction(EditFeature.snapEditInteraction);
        }
        initialMap.on('click', highlightEditFeature);

    }

    const highlightEditFeature = (evt) => {

        if (EditFeature.editSelectedFeature) {
            EditFeature.editSelectedFeature.getSource().clear();
            initialMap.removeLayer(EditFeature.editSelectedFeature);
        }
        var feature = initialMap.forEachFeatureAtPixel(evt.pixel,
            function (feature, layer) {
                return feature;
            });

        if (feature) {
            // var geometry = feature.getGeometry();
            // var coord = geometry.getCoordinates();
            // var coordinate = evt.coordinate;

            EditFeature.editSelectedFeature.getSource().addFeature(feature);

            setEditFeature((prevState) => {
                return ({ ...prevState, editSelectedFeature: EditFeature.editSelectedFeature, editStatus: 'Feature is selected' });
            });

            //console.log(EditFeature.editSelectedFeature);
        }
    }

    const clearEditSelection = (e) => {
        // initialMap.on('singleclick', function (evt) {
        //     registerInfoEvent(evt);
        // });

        initialMap.un('click', highlightEditFeature);

        if (EditFeature.editSelectedFeature) {
            EditFeature.editSelectedFeature.getSource().clear();
            initialMap.removeLayer(EditFeature.editSelectedFeature);
        }
        setEditFeature((prevState) => {
            return ({ ...prevState, editSelectedFeature: null, editStatus: '' });
        });

    }

    const modifyEditFeature = (e) => {
        initialMap.un('click', highlightEditFeature);

        if (EditFeature.modifyInteraction) {
            initialMap.removeInteraction(EditFeature.modifyInteraction);
        }
        if (EditFeature.snapEditInteraction) {
            initialMap.removeInteraction(EditFeature.snapEditInteraction);
        }

        var source_mod = EditFeature.editSelectedFeature.getSource();
        var modify = new Modify({
            source: source_mod
        });
        initialMap.addInteraction(modify);

        var source_g = EditFeature.editSelectedFeature.getSource();
        var snap_edit = new Snap({
            source: source_g
        });
        initialMap.addInteraction(snap_edit);

        setEditFeature((prevState) => {
            return ({ ...prevState, modifyInteraction: modify, snapEditInteraction: snap_edit, editStatus: 'Modify Vertices to Edit Feature and Save' });
        });

    }

    const saveModifyEditFeature = (e) => {

        var feat_mod = EditFeature.editSelectedFeature.getSource().getFeatures();

        var fid_feat_mod = feat_mod[0].getId();
        var coords = feat_mod[0].getGeometry();
        var format = new GML({
            srsName: 'urn:ogc:def:crs:EPSG::4326',
        });

        var gml3 = format.writeGeometryNode(coords, {
            featureProjection: 'urn:ogc:def:crs:EPSG::4326',
        });

        var url1 = 'http://20.205.116.37/geoserver/GISDB/wfs';
        var postData =
            '<wfs:Transaction service="WFS" version="1.1.0"\n' +
            'xmlns:ogc="http://www.opengis.net/ogc"\n' +
            'xmlns:wfs="http://www.opengis.net/wfs"\n' +
            'xmlns:gml="http://www.opengis.net/gml"\n' +
            'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n' +
            'xsi:schemaLocation="http://www.opengis.net/wfs http://schemas.opengis.net/wfs/1.1.0/WFS-transaction.xsd">\n' +
            '<wfs:Update typeName="' + EditFeature.selectedEditLayerName + '">\n' +
            '<wfs:Property>\n' +
            '<wfs:Name>geom</wfs:Name>\n' +
            '<wfs:Value>\n' +
            gml3.innerHTML + '\n' +
            '</wfs:Value>\n' +
            '</wfs:Property>\n' +
            '<ogc:Filter>\n' +
            '<ogc:FeatureId fid="' + fid_feat_mod + '"/>\n' +
            '</ogc:Filter>\n' +
            '</wfs:Update>\n' +
            '</wfs:Transaction>\n';
        var req = new XMLHttpRequest();
        req.open("POST", url1, false);
        req.setRequestHeader('Content-type', 'text/xml');
        req.onreadystatechange = function () {
            if (req.readyState != 4) return;
            if (req.status != 200 && req.status != 304) {
                alert('HTTP error ' + req.status);
                return;
            }
            if (this.readyState == 4 && this.status == 200) {
                const parser = new DOMParser();
                const xmlDOM = parser.parseFromString(req.responseText, "text/xml");
                const value = xmlDOM.getElementsByTagName("wfs:totalUpdated")[0].childNodes[0].nodeValue;
                if ("1" === value) {

                    EditFeature.editVectorLayer.getSource().refresh();
                    myOverlay.setPosition(undefined);
                    EditFeature.editSelectedFeature.getSource().clear();


                    setEditFeature((prevState) => {
                        return ({ ...prevState, modifyInteraction: null, snapEditInteraction: null, editSelectedFeature: EditFeature.editSelectedFeature, editStatus: 'Edit Feature is successful' });
                    });
                }
                else {
                    setEditFeature((prevState) => {
                        return ({ ...prevState, modifyInteraction: null, snapEditInteraction: null, editSelectedFeature: EditFeature.editSelectedFeature, editStatus: '' });
                    });
                }
            }
        }
        req.send(postData);
    }

    return (
        <>
            <div className="" style={{ marginBottom: 0 }}>
                <div id="map-container" style={{ height: '100vh', width: '100%' }} >
                    <div ref={mapElement} className="map-container" style={{ height: '100%', width: '100%' }}>
                    </div>
                    <div id="popup" class="ol-popup" ref={containerRef}>
                        <span id="popup-closer" class="ol-popup-closer" ref={closerRef}></span>
                        <div id="popup-content" ref={popupContentRef}></div>
                    </div>
                    <div id="measureToolPanel" class="custom-tool panel-hide">
                        <div>
                            <span title="Measure Line" id="measureLine" class="ol-unselectable ol-control" onClick={measureToolAction} >
                                <button> <i class="draw-line-icon"></i> </button>
                            </span>
                            <span title="Measure Polygon" id="measurePolygon" class="ol-unselectable ol-control" onClick={measureToolAction} >
                                <button> <i class="draw-polygon-icon"></i> </button>
                            </span>
                            <span title="Clear Measure" id="clearMeasure" class="ol-unselectable ol-control" onClick={measureToolAction} >
                                <button> <i class="clear-draw-icon"></i> </button>
                            </span>
                        </div>
                    </div >
                </div>
            </div >
        </>
    );
};

export default Map2D;
