var wms_layers = [];


        var lyr_ESRIWorldTopo_0 = new ol.layer.Tile({
            'title': 'ESRI World Topo',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Roads_1 = new ol.format.GeoJSON();
var features_Roads_1 = format_Roads_1.readFeatures(json_Roads_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Roads_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_1.addFeatures(features_Roads_1);
var lyr_Roads_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_1, 
                style: style_Roads_1,
                popuplayertitle: 'Roads',
                interactive: true,
                title: '<img src="styles/legend/Roads_1.png" /> Roads'
            });
var format_Pipelines_2 = new ol.format.GeoJSON();
var features_Pipelines_2 = format_Pipelines_2.readFeatures(json_Pipelines_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pipelines_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pipelines_2.addFeatures(features_Pipelines_2);
var lyr_Pipelines_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pipelines_2, 
                style: style_Pipelines_2,
                popuplayertitle: 'Pipelines',
                interactive: true,
    title: 'Pipelines<br />\
    <img src="styles/legend/Pipelines_2_0.png" /> 1<br />\
    <img src="styles/legend/Pipelines_2_1.png" /> 2<br />\
    <img src="styles/legend/Pipelines_2_2.png" /> 3<br />\
    <img src="styles/legend/Pipelines_2_3.png" /> <br />' });
var format_Junctions_3 = new ol.format.GeoJSON();
var features_Junctions_3 = format_Junctions_3.readFeatures(json_Junctions_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Junctions_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Junctions_3.addFeatures(features_Junctions_3);
var lyr_Junctions_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Junctions_3, 
                style: style_Junctions_3,
                popuplayertitle: 'Junctions',
                interactive: true,
                title: '<img src="styles/legend/Junctions_3.png" /> Junctions'
            });
var format_Valves_4 = new ol.format.GeoJSON();
var features_Valves_4 = format_Valves_4.readFeatures(json_Valves_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Valves_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Valves_4.addFeatures(features_Valves_4);
var lyr_Valves_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Valves_4, 
                style: style_Valves_4,
                popuplayertitle: 'Valves',
                interactive: true,
    title: 'Valves<br />\
    <img src="styles/legend/Valves_4_0.png" /> 1<br />\
    <img src="styles/legend/Valves_4_1.png" /> <br />' });

lyr_ESRIWorldTopo_0.setVisible(true);lyr_Roads_1.setVisible(true);lyr_Pipelines_2.setVisible(true);lyr_Junctions_3.setVisible(true);lyr_Valves_4.setVisible(true);
var layersList = [lyr_ESRIWorldTopo_0,lyr_Roads_1,lyr_Pipelines_2,lyr_Junctions_3,lyr_Valves_4];
lyr_Roads_1.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'ref': 'ref', 'type': 'type', 'oneway': 'oneway', 'bridge': 'bridge', 'Speed': 'Speed', 'Length': 'Length', 'Time': 'Time', 'Shape_Leng': 'Shape_Leng', 'E_Name': 'E_Name', 'MaxSpeed_m': 'MaxSpeed_m', 'Traffic_Lo': 'Traffic_Lo', });
lyr_Pipelines_2.set('fieldAliases', {'ASSETID': 'ASSETID', 'Domain_Net': 'Domain_Net', 'ASSETGROUP': 'ASSETGROUP', 'ASSETTYPE': 'ASSETTYPE', 'DIAMETER_M': 'DIAMETER_M', 'MATERIAL': 'MATERIAL', 'INSTALLATI': 'INSTALLATI', 'BURIALDEPT': 'BURIALDEPT', 'LENGTH_M': 'LENGTH_M', 'STATUS': 'STATUS', 'Z_Min': 'Z_Min', 'Z_Max': 'Z_Max', 'Z_Mean': 'Z_Mean', 'Pipe_z': 'Pipe_z', 'Relat_Pres': 'Relat_Pres', 'Perssure_i': 'Perssure_i', 'gridcode': 'gridcode', 'Flood_Leng': 'Flood_Leng', 'Flood_Expo': 'Flood_Expo', 'Flood_Risk': 'Flood_Risk', 'Flood_inde': 'Flood_inde', 'Age': 'Age', 'Age_risk': 'Age_risk', 'Age_Index': 'Age_Index', 'Material_r': 'Material_r', 'Material_I': 'Material_I', 'Traffic_Lo': 'Traffic_Lo', 'Shape_Leng': 'Shape_Leng', 'LOAD_CLASS': 'LOAD_CLASS', 'Depth_Clas': 'Depth_Clas', 'Roads_Risk': 'Roads_Risk', 'Roads_Inde': 'Roads_Inde', 'Total_Risk': 'Total_Risk', 'Total_Ri_1': 'Total_Ri_1', });
lyr_Junctions_3.set('fieldAliases', {'ASSETID': 'ASSETID', 'ASSETGROUP': 'ASSETGROUP', 'ASSETTYPE': 'ASSETTYPE', 'STATUS': 'STATUS', 'MATERIAL': 'MATERIAL', 'DIAMETER': 'DIAMETER', 'INSTALLYEA': 'INSTALLYEA', 'CONDITION': 'CONDITION', });
lyr_Valves_4.set('fieldAliases', {'ASSETID': 'ASSETID', 'ASSETGROUP': 'ASSETGROUP', 'ASSETTYPE': 'ASSETTYPE', 'STATUS': 'STATUS', 'MATERIAL': 'MATERIAL', 'DIAMETER': 'DIAMETER', 'INSTALLYEA': 'INSTALLYEA', 'CONDITION': 'CONDITION', });
lyr_Roads_1.set('fieldImages', {'osm_id': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'type': 'TextEdit', 'oneway': 'Range', 'bridge': 'Range', 'Speed': 'TextEdit', 'Length': 'TextEdit', 'Time': 'TextEdit', 'Shape_Leng': 'TextEdit', 'E_Name': 'TextEdit', 'MaxSpeed_m': 'TextEdit', 'Traffic_Lo': 'Range', });
lyr_Pipelines_2.set('fieldImages', {'ASSETID': 'TextEdit', 'Domain_Net': 'TextEdit', 'ASSETGROUP': 'Range', 'ASSETTYPE': 'Range', 'DIAMETER_M': 'TextEdit', 'MATERIAL': 'TextEdit', 'INSTALLATI': 'TextEdit', 'BURIALDEPT': 'TextEdit', 'LENGTH_M': 'TextEdit', 'STATUS': 'Range', 'Z_Min': 'TextEdit', 'Z_Max': 'TextEdit', 'Z_Mean': 'TextEdit', 'Pipe_z': 'TextEdit', 'Relat_Pres': 'TextEdit', 'Perssure_i': 'TextEdit', 'gridcode': 'TextEdit', 'Flood_Leng': 'TextEdit', 'Flood_Expo': 'TextEdit', 'Flood_Risk': 'TextEdit', 'Flood_inde': 'TextEdit', 'Age': 'Range', 'Age_risk': 'TextEdit', 'Age_Index': 'TextEdit', 'Material_r': 'TextEdit', 'Material_I': 'TextEdit', 'Traffic_Lo': 'Range', 'Shape_Leng': 'TextEdit', 'LOAD_CLASS': 'TextEdit', 'Depth_Clas': 'TextEdit', 'Roads_Risk': 'TextEdit', 'Roads_Inde': 'TextEdit', 'Total_Risk': 'TextEdit', 'Total_Ri_1': 'TextEdit', });
lyr_Junctions_3.set('fieldImages', {'ASSETID': 'TextEdit', 'ASSETGROUP': 'Range', 'ASSETTYPE': 'Range', 'STATUS': 'Range', 'MATERIAL': 'TextEdit', 'DIAMETER': 'Range', 'INSTALLYEA': 'Range', 'CONDITION': 'TextEdit', });
lyr_Valves_4.set('fieldImages', {'ASSETID': 'TextEdit', 'ASSETGROUP': 'Range', 'ASSETTYPE': 'Range', 'STATUS': 'Range', 'MATERIAL': 'TextEdit', 'DIAMETER': 'Range', 'INSTALLYEA': 'Range', 'CONDITION': 'TextEdit', });
lyr_Roads_1.set('fieldLabels', {'osm_id': 'hidden field', 'name': 'header label - visible with data', 'ref': 'hidden field', 'type': 'header label - visible with data', 'oneway': 'hidden field', 'bridge': 'hidden field', 'Speed': 'header label - visible with data', 'Length': 'header label - visible with data', 'Time': 'header label - visible with data', 'Shape_Leng': 'hidden field', 'E_Name': 'hidden field', 'MaxSpeed_m': 'header label - visible with data', 'Traffic_Lo': 'hidden field', });
lyr_Pipelines_2.set('fieldLabels', {'ASSETID': 'header label - visible with data', 'Domain_Net': 'hidden field', 'ASSETGROUP': 'hidden field', 'ASSETTYPE': 'hidden field', 'DIAMETER_M': 'header label - visible with data', 'MATERIAL': 'header label - visible with data', 'INSTALLATI': 'header label - visible with data', 'BURIALDEPT': 'header label - visible with data', 'LENGTH_M': 'header label - visible with data', 'STATUS': 'header label - visible with data', 'Z_Min': 'hidden field', 'Z_Max': 'hidden field', 'Z_Mean': 'hidden field', 'Pipe_z': 'header label - visible with data', 'Relat_Pres': 'header label - visible with data', 'Perssure_i': 'header label - visible with data', 'gridcode': 'hidden field', 'Flood_Leng': 'hidden field', 'Flood_Expo': 'hidden field', 'Flood_Risk': 'header label - visible with data', 'Flood_inde': 'header label - visible with data', 'Age': 'header label - visible with data', 'Age_risk': 'header label - visible with data', 'Age_Index': 'header label - visible with data', 'Material_r': 'header label - visible with data', 'Material_I': 'header label - visible with data', 'Traffic_Lo': 'header label - visible with data', 'Shape_Leng': 'hidden field', 'LOAD_CLASS': 'hidden field', 'Depth_Clas': 'hidden field', 'Roads_Risk': 'header label - visible with data', 'Roads_Inde': 'header label - visible with data', 'Total_Risk': 'header label - visible with data', 'Total_Ri_1': 'header label - visible with data', });
lyr_Junctions_3.set('fieldLabels', {'ASSETID': 'header label - visible with data', 'ASSETGROUP': 'hidden field', 'ASSETTYPE': 'hidden field', 'STATUS': 'header label - visible with data', 'MATERIAL': 'header label - visible with data', 'DIAMETER': 'header label - visible with data', 'INSTALLYEA': 'header label - visible with data', 'CONDITION': 'header label - visible with data', });
lyr_Valves_4.set('fieldLabels', {'ASSETID': 'header label - visible with data', 'ASSETGROUP': 'hidden field', 'ASSETTYPE': 'hidden field', 'STATUS': 'header label - visible with data', 'MATERIAL': 'header label - visible with data', 'DIAMETER': 'header label - visible with data', 'INSTALLYEA': 'header label - visible with data', 'CONDITION': 'header label - visible with data', });
lyr_Valves_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});