gdjs.telaResultadocaosCode = {};
gdjs.telaResultadocaosCode.localVariables = [];
gdjs.telaResultadocaosCode.idToCallbackMap = new Map();
gdjs.telaResultadocaosCode.GDNewSpriteObjects1= [];
gdjs.telaResultadocaosCode.GDNewSpriteObjects2= [];
gdjs.telaResultadocaosCode.GDNewTextObjects1= [];
gdjs.telaResultadocaosCode.GDNewTextObjects2= [];
gdjs.telaResultadocaosCode.GDtextPremioObjects1= [];
gdjs.telaResultadocaosCode.GDtextPremioObjects2= [];
gdjs.telaResultadocaosCode.GDnumerosortObjects1= [];
gdjs.telaResultadocaosCode.GDnumerosortObjects2= [];
gdjs.telaResultadocaosCode.GDbackObjects1= [];
gdjs.telaResultadocaosCode.GDbackObjects2= [];


gdjs.telaResultadocaosCode.mapOfGDgdjs_9546telaResultadocaosCode_9546GDbackObjects1Objects = Hashtable.newFrom({"back": gdjs.telaResultadocaosCode.GDbackObjects1});
gdjs.telaResultadocaosCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("numerosort"), gdjs.telaResultadocaosCode.GDnumerosortObjects1);
gdjs.copyArray(runtimeScene.getObjects("textPremio"), gdjs.telaResultadocaosCode.GDtextPremioObjects1);
{for(var i = 0, len = gdjs.telaResultadocaosCode.GDtextPremioObjects1.length ;i < len;++i) {
    gdjs.telaResultadocaosCode.GDtextPremioObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().get("ultimoPremio")));
}
}
{for(var i = 0, len = gdjs.telaResultadocaosCode.GDnumerosortObjects1.length ;i < len;++i) {
    gdjs.telaResultadocaosCode.GDnumerosortObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(6)));
}
}
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(1);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "mega", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(0).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "mystic3", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(7).getAsNumber());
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
}

}


{

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.telaResultadocaosCode.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.telaResultadocaosCode.mapOfGDgdjs_9546telaResultadocaosCode_9546GDbackObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Espera2222", false);
}
}

}


};

gdjs.telaResultadocaosCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.telaResultadocaosCode.GDNewSpriteObjects1.length = 0;
gdjs.telaResultadocaosCode.GDNewSpriteObjects2.length = 0;
gdjs.telaResultadocaosCode.GDNewTextObjects1.length = 0;
gdjs.telaResultadocaosCode.GDNewTextObjects2.length = 0;
gdjs.telaResultadocaosCode.GDtextPremioObjects1.length = 0;
gdjs.telaResultadocaosCode.GDtextPremioObjects2.length = 0;
gdjs.telaResultadocaosCode.GDnumerosortObjects1.length = 0;
gdjs.telaResultadocaosCode.GDnumerosortObjects2.length = 0;
gdjs.telaResultadocaosCode.GDbackObjects1.length = 0;
gdjs.telaResultadocaosCode.GDbackObjects2.length = 0;

gdjs.telaResultadocaosCode.eventsList0(runtimeScene);
gdjs.telaResultadocaosCode.GDNewSpriteObjects1.length = 0;
gdjs.telaResultadocaosCode.GDNewSpriteObjects2.length = 0;
gdjs.telaResultadocaosCode.GDNewTextObjects1.length = 0;
gdjs.telaResultadocaosCode.GDNewTextObjects2.length = 0;
gdjs.telaResultadocaosCode.GDtextPremioObjects1.length = 0;
gdjs.telaResultadocaosCode.GDtextPremioObjects2.length = 0;
gdjs.telaResultadocaosCode.GDnumerosortObjects1.length = 0;
gdjs.telaResultadocaosCode.GDnumerosortObjects2.length = 0;
gdjs.telaResultadocaosCode.GDbackObjects1.length = 0;
gdjs.telaResultadocaosCode.GDbackObjects2.length = 0;


return;

}

gdjs['telaResultadocaosCode'] = gdjs.telaResultadocaosCode;
