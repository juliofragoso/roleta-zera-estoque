gdjs.premio10Code = {};
gdjs.premio10Code.localVariables = [];
gdjs.premio10Code.idToCallbackMap = new Map();
gdjs.premio10Code.GDNewSpriteObjects1= [];
gdjs.premio10Code.GDNewSpriteObjects2= [];
gdjs.premio10Code.GDNewTextObjects1= [];
gdjs.premio10Code.GDNewTextObjects2= [];
gdjs.premio10Code.GDtextPremioObjects1= [];
gdjs.premio10Code.GDtextPremioObjects2= [];
gdjs.premio10Code.GDnumerosortObjects1= [];
gdjs.premio10Code.GDnumerosortObjects2= [];
gdjs.premio10Code.GDbackObjects1= [];
gdjs.premio10Code.GDbackObjects2= [];


gdjs.premio10Code.mapOfGDgdjs_9546premio10Code_9546GDbackObjects1Objects = Hashtable.newFrom({"back": gdjs.premio10Code.GDbackObjects1});
gdjs.premio10Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("numerosort"), gdjs.premio10Code.GDnumerosortObjects1);
gdjs.copyArray(runtimeScene.getObjects("textPremio"), gdjs.premio10Code.GDtextPremioObjects1);
{for(var i = 0, len = gdjs.premio10Code.GDtextPremioObjects1.length ;i < len;++i) {
    gdjs.premio10Code.GDtextPremioObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().get("ultimoPremio")));
}
}
{for(var i = 0, len = gdjs.premio10Code.GDnumerosortObjects1.length ;i < len;++i) {
    gdjs.premio10Code.GDnumerosortObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(6)));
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

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.premio10Code.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.premio10Code.mapOfGDgdjs_9546premio10Code_9546GDbackObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Espera", false);
}
}

}


};

gdjs.premio10Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.premio10Code.GDNewSpriteObjects1.length = 0;
gdjs.premio10Code.GDNewSpriteObjects2.length = 0;
gdjs.premio10Code.GDNewTextObjects1.length = 0;
gdjs.premio10Code.GDNewTextObjects2.length = 0;
gdjs.premio10Code.GDtextPremioObjects1.length = 0;
gdjs.premio10Code.GDtextPremioObjects2.length = 0;
gdjs.premio10Code.GDnumerosortObjects1.length = 0;
gdjs.premio10Code.GDnumerosortObjects2.length = 0;
gdjs.premio10Code.GDbackObjects1.length = 0;
gdjs.premio10Code.GDbackObjects2.length = 0;

gdjs.premio10Code.eventsList0(runtimeScene);
gdjs.premio10Code.GDNewSpriteObjects1.length = 0;
gdjs.premio10Code.GDNewSpriteObjects2.length = 0;
gdjs.premio10Code.GDNewTextObjects1.length = 0;
gdjs.premio10Code.GDNewTextObjects2.length = 0;
gdjs.premio10Code.GDtextPremioObjects1.length = 0;
gdjs.premio10Code.GDtextPremioObjects2.length = 0;
gdjs.premio10Code.GDnumerosortObjects1.length = 0;
gdjs.premio10Code.GDnumerosortObjects2.length = 0;
gdjs.premio10Code.GDbackObjects1.length = 0;
gdjs.premio10Code.GDbackObjects2.length = 0;


return;

}

gdjs['premio10Code'] = gdjs.premio10Code;
