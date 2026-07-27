var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'Open Street Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_IDP_Sites_GP2IDP_DrodroFataki_1 = new ol.format.GeoJSON();
var features_IDP_Sites_GP2IDP_DrodroFataki_1 = format_IDP_Sites_GP2IDP_DrodroFataki_1.readFeatures(json_IDP_Sites_GP2IDP_DrodroFataki_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IDP_Sites_GP2IDP_DrodroFataki_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IDP_Sites_GP2IDP_DrodroFataki_1.addFeatures(features_IDP_Sites_GP2IDP_DrodroFataki_1);
var lyr_IDP_Sites_GP2IDP_DrodroFataki_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IDP_Sites_GP2IDP_DrodroFataki_1, 
                style: style_IDP_Sites_GP2IDP_DrodroFataki_1,
                popuplayertitle: 'IDP_Sites_GP2 — IDP_DrodroFataki',
                interactive: true,
                title: '<img src="styles/legend/IDP_Sites_GP2IDP_DrodroFataki_1.png" /> IDP_Sites_GP2 — IDP_DrodroFataki'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_IDP_Sites_GP2IDP_DrodroFataki_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_IDP_Sites_GP2IDP_DrodroFataki_1];
lyr_IDP_Sites_GP2IDP_DrodroFataki_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'PROVINCE_': 'PROVINCE_', 'CODE_PROVI': 'CODE_PROVI', 'TERRITOIRE': 'TERRITOIRE', 'CODE_TERRI': 'CODE_TERRI', 'ZONE_DE_SA': 'ZONE_DE_SA', 'CODE_ZONE_': 'CODE_ZONE_', 'AIRE_DE_SA': 'AIRE_DE_SA', 'CODE_AIRE_': 'CODE_AIRE_', 'NOM_DU_SIT': 'NOM_DU_SIT', 'CODE_SITE_': 'CODE_SITE_', 'TYPE_DE_SI': 'TYPE_DE_SI', 'LONGITUDE_': 'LONGITUDE_', 'LATITUDE_': 'LATITUDE_', 'MENAGES_': 'MENAGES_', 'INDIVIDUS_': 'INDIVIDUS_', 'F0___5_F': 'F0___5_F', 'F6___17_F': 'F6___17_F', 'F18___59_F': 'F18___59_F', 'F60___F': 'F60___F', 'F0___5_H': 'F0___5_H', 'F6___17_H': 'F6___17_H', 'F18___59_H': 'F18___59_H', 'F60___H': 'F60___H', 'GESTIONNAI': 'GESTIONNAI', 'COORDINATE': 'COORDINATE', 'Field27': 'Field27', 'Pop': 'Pop', });
lyr_IDP_Sites_GP2IDP_DrodroFataki_1.set('fieldImages', {'OBJECTID': '', 'PROVINCE_': '', 'CODE_PROVI': '', 'TERRITOIRE': '', 'CODE_TERRI': '', 'ZONE_DE_SA': '', 'CODE_ZONE_': '', 'AIRE_DE_SA': '', 'CODE_AIRE_': '', 'NOM_DU_SIT': '', 'CODE_SITE_': '', 'TYPE_DE_SI': '', 'LONGITUDE_': '', 'LATITUDE_': '', 'MENAGES_': '', 'INDIVIDUS_': '', 'F0___5_F': '', 'F6___17_F': '', 'F18___59_F': '', 'F60___F': '', 'F0___5_H': '', 'F6___17_H': '', 'F18___59_H': '', 'F60___H': '', 'GESTIONNAI': '', 'COORDINATE': '', 'Field27': '', 'Pop': '', });
lyr_IDP_Sites_GP2IDP_DrodroFataki_1.set('fieldLabels', {'OBJECTID': 'no label', 'PROVINCE_': 'no label', 'CODE_PROVI': 'no label', 'TERRITOIRE': 'no label', 'CODE_TERRI': 'no label', 'ZONE_DE_SA': 'no label', 'CODE_ZONE_': 'no label', 'AIRE_DE_SA': 'no label', 'CODE_AIRE_': 'no label', 'NOM_DU_SIT': 'inline label - visible with data', 'CODE_SITE_': 'no label', 'TYPE_DE_SI': 'no label', 'LONGITUDE_': 'no label', 'LATITUDE_': 'no label', 'MENAGES_': 'no label', 'INDIVIDUS_': 'no label', 'F0___5_F': 'no label', 'F6___17_F': 'no label', 'F18___59_F': 'no label', 'F60___F': 'no label', 'F0___5_H': 'no label', 'F6___17_H': 'no label', 'F18___59_H': 'no label', 'F60___H': 'no label', 'GESTIONNAI': 'no label', 'COORDINATE': 'no label', 'Field27': 'no label', 'Pop': 'no label', });
lyr_IDP_Sites_GP2IDP_DrodroFataki_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});