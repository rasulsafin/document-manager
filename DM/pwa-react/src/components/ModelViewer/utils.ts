import { ContextMenu, Entity, TreeViewPlugin } from "@xeokit/xeokit-sdk";

export interface IContext {
  treeViewPlugin: TreeViewPlugin;
  entity: Entity;
  afterShow: () => void;
  createRecord: () => void;
}

export function getCanvasPosFromEvent(event: any) {
  const canvasPos = [];

  let element = event.target;
  let totalOffsetLeft = 0;
  let totalOffsetTop = 0;
  let totalScrollX = 0;
  let totalScrollY = 0;
  while (element.offsetParent) {
    totalOffsetLeft += element.offsetLeft;
    totalOffsetTop += element.offsetTop;
    totalScrollX += element.scrollLeft;
    totalScrollY += element.scrollTop;
    element = element.offsetParent;
  }
  canvasPos[0] = event.pageX + totalScrollX - totalOffsetLeft;
  canvasPos[1] = event.pageY + totalScrollY - totalOffsetTop;

  return canvasPos;
}

export function base64ToUint8Array(base64: any) {
  const binaryString = atob(base64);
  const { length } = binaryString;
  const bytes = new Uint8Array(length);
  for (let i = 0; i < length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export const objectContextMenu = new ContextMenu({
  enabled: true,
  items: [
    [
      {
        title: "В Слои",
        doAction(context: IContext) {
          context.afterShow();
          const objectId = context.entity.id;
          context.treeViewPlugin.showNode(String(objectId));
        },
      },
      {
        title: "Создать задачу",
        doAction(context: IContext) {
          context.createRecord();
        },
      },
      {
        title: "Информация",
        doAction() {},
      },
    ],
  ],
});
