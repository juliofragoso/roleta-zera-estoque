gdjs.telaResultadonaofoiCode = {};
gdjs.telaResultadonaofoiCode.localVariables = [];
gdjs.telaResultadonaofoiCode.idToCallbackMap = new Map();
gdjs.telaResultadonaofoiCode.GDNewSpriteObjects1= [];
gdjs.telaResultadonaofoiCode.GDNewSpriteObjects2= [];
gdjs.telaResultadonaofoiCode.GDNewTextObjects1= [];
gdjs.telaResultadonaofoiCode.GDNewTextObjects2= [];
gdjs.telaResultadonaofoiCode.GDtextPremioObjects1= [];
gdjs.telaResultadonaofoiCode.GDtextPremioObjects2= [];
gdjs.telaResultadonaofoiCode.GDnumerosortObjects1= [];
gdjs.telaResultadonaofoiCode.GDnumerosortObjects2= [];
gdjs.telaResultadonaofoiCode.GDbackObjects1= [];
gdjs.telaResultadonaofoiCode.GDbackObjects2= [];


gdjs.telaResultadonaofoiCode.mapOfGDgdjs_9546telaResultadonaofoiCode_9546GDbackObjects1Objects = Hashtable.newFrom({"back": gdjs.telaResultadonaofoiCode.GDbackObjects1});
gdjs.telaResultadonaofoiCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("numerosort"), gdjs.telaResultadonaofoiCode.GDnumerosortObjects1);
gdjs.copyArray(runtimeScene.getObjects("textPremio"), gdjs.telaResultadonaofoiCode.GDtextPremioObjects1);
{for(var i = 0, len = gdjs.telaResultadonaofoiCode.GDtextPremioObjects1.length ;i < len;++i) {
    gdjs.telaResultadonaofoiCode.GDtextPremioObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().get("ultimoPremio")));
}
}
{for(var i = 0, len = gdjs.telaResultadonaofoiCode.GDnumerosortObjects1.length ;i < len;++i) {
    gdjs.telaResultadonaofoiCode.GDnumerosortObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(6)));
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

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.telaResultadonaofoiCode.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.telaResultadonaofoiCode.mapOfGDgdjs_9546telaResultadonaofoiCode_9546GDbackObjects1Objects, runtimeScene, true, false);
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

gdjs.telaResultadonaofoiCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.telaResultadonaofoiCode.GDNewSpriteObjects1.length = 0;
gdjs.telaResultadonaofoiCode.GDNewSpriteObjects2.length = 0;
gdjs.telaResultadonaofoiCode.GDNewTextObjects1.length = 0;
gdjs.telaResultadonaofoiCode.GDNewTextObjects2.length = 0;
gdjs.telaResultadonaofoiCode.GDtextPremioObjects1.length = 0;
gdjs.telaResultadonaofoiCode.GDtextPremioObjects2.length = 0;
gdjs.telaResultadonaofoiCode.GDnumerosortObjects1.length = 0;
gdjs.telaResultadonaofoiCode.GDnumerosortObjects2.length = 0;
gdjs.telaResultadonaofoiCode.GDbackObjects1.length = 0;
gdjs.telaResultadonaofoiCode.GDbackObjects2.length = 0;

gdjs.telaResultadonaofoiCode.eventsList0(runtimeScene);
gdjs.telaResultadonaofoiCode.GDNewSpriteObjects1.length = 0;
gdjs.telaResultadonaofoiCode.GDNewSpriteObjects2.length = 0;
gdjs.telaResultadonaofoiCode.GDNewTextObjects1.length = 0;
gdjs.telaResultadonaofoiCode.GDNewTextObjects2.length = 0;
gdjs.telaResultadonaofoiCode.GDtextPremioObjects1.length = 0;
gdjs.telaResultadonaofoiCode.GDtextPremioObjects2.length = 0;
gdjs.telaResultadonaofoiCode.GDnumerosortObjects1.length = 0;
gdjs.telaResultadonaofoiCode.GDnumerosortObjects2.length = 0;
gdjs.telaResultadonaofoiCode.GDbackObjects1.length = 0;
gdjs.telaResultadonaofoiCode.GDbackObjects2.length = 0;


return;

}

gdjs['telaResultadonaofoiCode'] = gdjs.telaResultadonaofoiCode;
