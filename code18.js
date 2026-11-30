gdjs.ADMINCode = {};
gdjs.ADMINCode.localVariables = [];
gdjs.ADMINCode.idToCallbackMap = new Map();
gdjs.ADMINCode.GDroletaadminObjects1= [];
gdjs.ADMINCode.GDroletaadminObjects2= [];
gdjs.ADMINCode.GDbgObjects1= [];
gdjs.ADMINCode.GDbgObjects2= [];
gdjs.ADMINCode.GDpainelObjects1= [];
gdjs.ADMINCode.GDpainelObjects2= [];
gdjs.ADMINCode.GDqt0Objects1= [];
gdjs.ADMINCode.GDqt0Objects2= [];
gdjs.ADMINCode.GDqt1Objects1= [];
gdjs.ADMINCode.GDqt1Objects2= [];
gdjs.ADMINCode.GDqt2Objects1= [];
gdjs.ADMINCode.GDqt2Objects2= [];
gdjs.ADMINCode.GDqt3Objects1= [];
gdjs.ADMINCode.GDqt3Objects2= [];
gdjs.ADMINCode.GDqt4Objects1= [];
gdjs.ADMINCode.GDqt4Objects2= [];
gdjs.ADMINCode.GDqt5Objects1= [];
gdjs.ADMINCode.GDqt5Objects2= [];
gdjs.ADMINCode.GDqt6Objects1= [];
gdjs.ADMINCode.GDqt6Objects2= [];
gdjs.ADMINCode.GDqt7Objects1= [];
gdjs.ADMINCode.GDqt7Objects2= [];
gdjs.ADMINCode.GDbt_9595restaurarObjects1= [];
gdjs.ADMINCode.GDbt_9595restaurarObjects2= [];
gdjs.ADMINCode.GDbt_9595voltarObjects1= [];
gdjs.ADMINCode.GDbt_9595voltarObjects2= [];
gdjs.ADMINCode.GDbt_9595voltar_9595actionObjects1= [];
gdjs.ADMINCode.GDbt_9595voltar_9595actionObjects2= [];
gdjs.ADMINCode.GDbt_9595restaurar_9595actionObjects1= [];
gdjs.ADMINCode.GDbt_9595restaurar_9595actionObjects2= [];
gdjs.ADMINCode.GDbt_9595salvarObjects1= [];
gdjs.ADMINCode.GDbt_9595salvarObjects2= [];
gdjs.ADMINCode.GDbt_9595salvar_9595actionObjects1= [];
gdjs.ADMINCode.GDbt_9595salvar_9595actionObjects2= [];


gdjs.ADMINCode.mapOfGDgdjs_9546ADMINCode_9546GDbt_95959595voltar_95959595actionObjects1Objects = Hashtable.newFrom({"bt_voltar_action": gdjs.ADMINCode.GDbt_9595voltar_9595actionObjects1});
gdjs.ADMINCode.mapOfGDgdjs_9546ADMINCode_9546GDbt_95959595restaurar_95959595actionObjects1Objects = Hashtable.newFrom({"bt_restaurar_action": gdjs.ADMINCode.GDbt_9595restaurar_9595actionObjects1});
gdjs.ADMINCode.mapOfGDgdjs_9546ADMINCode_9546GDbt_95959595salvar_95959595actionObjects1Objects = Hashtable.newFrom({"bt_salvar_action": gdjs.ADMINCode.GDbt_9595salvar_9595actionObjects1});
gdjs.ADMINCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("qt0"), gdjs.ADMINCode.GDqt0Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt1"), gdjs.ADMINCode.GDqt1Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt2"), gdjs.ADMINCode.GDqt2Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt3"), gdjs.ADMINCode.GDqt3Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt4"), gdjs.ADMINCode.GDqt4Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt5"), gdjs.ADMINCode.GDqt5Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt6"), gdjs.ADMINCode.GDqt6Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt7"), gdjs.ADMINCode.GDqt7Objects1);
{for(var i = 0, len = gdjs.ADMINCode.GDqt0Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt0Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(0).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt1Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt1Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(1).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt2Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt2Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(2).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt3Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt3Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(3).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt4Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt4Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(4).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt5Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt5Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(5).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt6Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt6Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(6).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt7Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt7Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(7).getAsString());
}
}
{runtimeScene.getGame().getVariables().getFromIndex(5).setNumber(10);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bt_voltar_action"), gdjs.ADMINCode.GDbt_9595voltar_9595actionObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ADMINCode.mapOfGDgdjs_9546ADMINCode_9546GDbt_95959595voltar_95959595actionObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Espera2222", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bt_restaurar_action"), gdjs.ADMINCode.GDbt_9595restaurar_9595actionObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ADMINCode.mapOfGDgdjs_9546ADMINCode_9546GDbt_95959595restaurar_95959595actionObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("qt0"), gdjs.ADMINCode.GDqt0Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt1"), gdjs.ADMINCode.GDqt1Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt2"), gdjs.ADMINCode.GDqt2Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt3"), gdjs.ADMINCode.GDqt3Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt4"), gdjs.ADMINCode.GDqt4Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt5"), gdjs.ADMINCode.GDqt5Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt6"), gdjs.ADMINCode.GDqt6Objects1);
gdjs.copyArray(runtimeScene.getObjects("qt7"), gdjs.ADMINCode.GDqt7Objects1);
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(0).setNumber(250);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(1).setNumber(250);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(2).setNumber(250);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(3).setNumber(250);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(4).setNumber(250);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(5).setNumber(250);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(6).setNumber(250);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(7).setNumber(250);
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt0Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt0Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(0).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt1Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt1Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(1).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt2Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt2Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(2).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt3Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt3Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(3).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt4Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt4Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(4).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt5Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt5Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(5).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt6Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt6Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(6).getAsString());
}
}
{for(var i = 0, len = gdjs.ADMINCode.GDqt7Objects1.length ;i < len;++i) {
    gdjs.ADMINCode.GDqt7Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(3).getChild(7).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bt_salvar_action"), gdjs.ADMINCode.GDbt_9595salvar_9595actionObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ADMINCode.mapOfGDgdjs_9546ADMINCode_9546GDbt_95959595salvar_95959595actionObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "mega", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(0).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "mystic1", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(1).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "herois", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(2).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "mystic2", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(3).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "caos", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(4).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "naofoi", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(5).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "fogo", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(6).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "mystic3", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(7).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.ADMINCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ADMINCode.GDroletaadminObjects1.length = 0;
gdjs.ADMINCode.GDroletaadminObjects2.length = 0;
gdjs.ADMINCode.GDbgObjects1.length = 0;
gdjs.ADMINCode.GDbgObjects2.length = 0;
gdjs.ADMINCode.GDpainelObjects1.length = 0;
gdjs.ADMINCode.GDpainelObjects2.length = 0;
gdjs.ADMINCode.GDqt0Objects1.length = 0;
gdjs.ADMINCode.GDqt0Objects2.length = 0;
gdjs.ADMINCode.GDqt1Objects1.length = 0;
gdjs.ADMINCode.GDqt1Objects2.length = 0;
gdjs.ADMINCode.GDqt2Objects1.length = 0;
gdjs.ADMINCode.GDqt2Objects2.length = 0;
gdjs.ADMINCode.GDqt3Objects1.length = 0;
gdjs.ADMINCode.GDqt3Objects2.length = 0;
gdjs.ADMINCode.GDqt4Objects1.length = 0;
gdjs.ADMINCode.GDqt4Objects2.length = 0;
gdjs.ADMINCode.GDqt5Objects1.length = 0;
gdjs.ADMINCode.GDqt5Objects2.length = 0;
gdjs.ADMINCode.GDqt6Objects1.length = 0;
gdjs.ADMINCode.GDqt6Objects2.length = 0;
gdjs.ADMINCode.GDqt7Objects1.length = 0;
gdjs.ADMINCode.GDqt7Objects2.length = 0;
gdjs.ADMINCode.GDbt_9595restaurarObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595restaurarObjects2.length = 0;
gdjs.ADMINCode.GDbt_9595voltarObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595voltarObjects2.length = 0;
gdjs.ADMINCode.GDbt_9595voltar_9595actionObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595voltar_9595actionObjects2.length = 0;
gdjs.ADMINCode.GDbt_9595restaurar_9595actionObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595restaurar_9595actionObjects2.length = 0;
gdjs.ADMINCode.GDbt_9595salvarObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595salvarObjects2.length = 0;
gdjs.ADMINCode.GDbt_9595salvar_9595actionObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595salvar_9595actionObjects2.length = 0;

gdjs.ADMINCode.eventsList0(runtimeScene);
gdjs.ADMINCode.GDroletaadminObjects1.length = 0;
gdjs.ADMINCode.GDroletaadminObjects2.length = 0;
gdjs.ADMINCode.GDbgObjects1.length = 0;
gdjs.ADMINCode.GDbgObjects2.length = 0;
gdjs.ADMINCode.GDpainelObjects1.length = 0;
gdjs.ADMINCode.GDpainelObjects2.length = 0;
gdjs.ADMINCode.GDqt0Objects1.length = 0;
gdjs.ADMINCode.GDqt0Objects2.length = 0;
gdjs.ADMINCode.GDqt1Objects1.length = 0;
gdjs.ADMINCode.GDqt1Objects2.length = 0;
gdjs.ADMINCode.GDqt2Objects1.length = 0;
gdjs.ADMINCode.GDqt2Objects2.length = 0;
gdjs.ADMINCode.GDqt3Objects1.length = 0;
gdjs.ADMINCode.GDqt3Objects2.length = 0;
gdjs.ADMINCode.GDqt4Objects1.length = 0;
gdjs.ADMINCode.GDqt4Objects2.length = 0;
gdjs.ADMINCode.GDqt5Objects1.length = 0;
gdjs.ADMINCode.GDqt5Objects2.length = 0;
gdjs.ADMINCode.GDqt6Objects1.length = 0;
gdjs.ADMINCode.GDqt6Objects2.length = 0;
gdjs.ADMINCode.GDqt7Objects1.length = 0;
gdjs.ADMINCode.GDqt7Objects2.length = 0;
gdjs.ADMINCode.GDbt_9595restaurarObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595restaurarObjects2.length = 0;
gdjs.ADMINCode.GDbt_9595voltarObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595voltarObjects2.length = 0;
gdjs.ADMINCode.GDbt_9595voltar_9595actionObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595voltar_9595actionObjects2.length = 0;
gdjs.ADMINCode.GDbt_9595restaurar_9595actionObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595restaurar_9595actionObjects2.length = 0;
gdjs.ADMINCode.GDbt_9595salvarObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595salvarObjects2.length = 0;
gdjs.ADMINCode.GDbt_9595salvar_9595actionObjects1.length = 0;
gdjs.ADMINCode.GDbt_9595salvar_9595actionObjects2.length = 0;


return;

}

gdjs['ADMINCode'] = gdjs.ADMINCode;
