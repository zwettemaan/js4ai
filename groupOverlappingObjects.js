/////////////////////////////////////////////////////////////////
//Group Overlapping (Beta) -- CS, CS2, CS3
//>=--------------------------------------
//
// Note: Kris Coppieters (kris@rorohiko.com) optimized this script on 5/Feb/2026. It runs much faster
// now and can handle larger groups.
//
//
//  Groups all overlapping objects in selection into discrete groups.
//  The definition for 'overlapping' is based on objects bounding boxes, not their actual geometry.
//  Each new groups zOrder is determined by the depth of the front-most object in each group.
//  There is no limit to the number of groups created.
//  Any non-overlapping objects are ignored.
//
// Note: Currently, this is not very efficient code. It works well on small groups (less than 120 objects)
// and works faster on smaller groupings. Running this on a huge number of objects will likely crash illustrator.
// It serves my purposes, but test it's limits on your machine, and use at your own risk.
// On a 2.53GHz P4, a group of 100 objects took 20 seconds with 2 groups.
//
//
//
//>=--------------------------------------
// JS code (c) copyright: John Wundes ( john@wundes.com ) www.wundes.com
//copyright full text here:  http://www.wundes.com/js4ai/copyright.txt
//////////////////////////////////////////////////////////////////

//this little section is just for testing
//the number of times each function is called.
var testmode = 0;
var t1=t2=0;
var testmsg="";
//
//
//

if(selection.length>1){
    var slen = selection.length;
    t1 = slen;
    var hitList= new Array(slen);
    var groupArr = new Array(0);
    var groupByElement = new Array(slen);
    // for each element in selection
    for (var sx=0; sx<slen; sx++){
        var tArr = groupByElement[sx];
        for (var si=sx + 1; si<slen; si++){
            //note each object hits itself once.
            if (hitTest(selection[sx],selection[si])) {
                if (! tArr) {
                    tArr = new Array();
                    groupArr.push(tArr);

                    tArr.push(selection[sx]);
                    groupByElement[sx] = tArr;
                }

                tArr.push(selection[si]);
                groupByElement[si] = tArr;
            }
        }
    }


var zError = 0;
var gaLen = groupArr.length;
for(var each=0;each<gaLen;each++){
    t2 += groupArr[each].length; //----------------------------------------------loop tracker
}

if(zError==1){
    alert("cannot read some objects zOrderPosition");
}
//alert("halftime");
for(var each =0;each<gaLen;each++){
    groupAll(groupArr[each]);
}
//
//---all done with main code, now display statistics if you care...
//

testmsg="\nObjects processed: "+t1+"\nObjects grouped: "+t2+"\nObjects ignored: "+(t1-t2);

var x=0;

while(x<selection.length){

    if(selection[x].name == "wundes_GO_group"){
         selection[x].name = "";
    }else{
        selection[x].selected = false;
          x--;
    }
    x++;
}
redraw();
alert(groupArr.length+" groups created.\n----------------"+testmsg);
}


//----------------------------------------------------------->
//--------------------------------functions------------------<
//----------------------------------------------------------->
function sortBy_zOrder(a, b) {
        if(a.zOrderPosition==undefined){
            alert(a.zOrderPosition);
            zError = 1;
             return 0;
        }
        var x = Number(a.zOrderPosition);
        var y = Number(b.zOrderPosition);


return ((x < y) ? -1 : ((x > y) ? 1 : 0));
}

function groupAll(arr){
    var tempGroup = arr[0].parent.groupItems.add();

    tempGroup.move(arr[0],ElementPlacement.PLACEBEFORE);
    var max = arr.length;
    for(var i=max-1;i>=0;i--){
        arr[i].move(tempGroup,ElementPlacement.INSIDE);
    }
    //name the object for selection at end... (will be removed later)
    tempGroup.name = "wundes_GO_group";
    tempGroup.selected = true;

}
//---------------hitTest functions ---------------
function hitTest(a,b){
    var OK=0;
    var agb = a.geometricBounds;
    var bgb = b.geometricBounds;
    if(! isWithinX(agb,bgb,b) && ! isWithinX(bgb,agb,a)){
        return false;
    }
    if(! isWithinY(agb,bgb,a) && ! isWithinY(bgb,agb,b)){
        return false;
    }
    return true;
}
function isWithinX(agb,bgb,b){
    var p1 = agb[0];
    var p2 = bgb[0];
    if(p2<=p1 && p1<=p2+b.width){
         return true;
    }else{
        return false;
    }
}
function isWithinY(agb,bgb,a){
    var p3 = agb[1];
    var p4 = bgb[1];
    if(p3>=p4 && p4>=(p3-a.height)){
        return true;
    }
        return false;
}
