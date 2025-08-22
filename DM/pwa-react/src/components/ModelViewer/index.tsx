import React, { useEffect, useRef, useState } from "react";
import {
  AnnotationsPlugin,
  TreeViewPlugin,
  Viewer,
  XKTLoaderPlugin,
} from "@xeokit/xeokit-sdk";
import { useDispatch, useSelector } from "react-redux";
import { Box, Paper, Typography } from "@mui/material";
// eslint-disable-next-line import/extensions,import/no-unresolved
import Popover from "./components/Popover";
// eslint-disable-next-line import/extensions,import/no-unresolved
import ModelsView from "./components/ModelsView";
// eslint-disable-next-line import/extensions,import/no-unresolved
import RecordModal from "../Modals/RecordModal";
import { useModal } from "../../hooks/useModal";
import { getModelById, getModels } from "../../services/ModelsSlice.ts";
import {
  base64ToUint8Array,
  getCanvasPosFromEvent,
  objectContextMenu,
} from "./utils.ts";
import { IRecordAnnotation } from "../../pages/RecordsPage/interfaces/RecordCreateDto.ts";
import "./style.css";

const Index = () => {
  const [showAction, setShowAction] = useState<"Models" | "Objects">("Models");
  const [currentAnnotation, setCurrentAnnotation] =
    useState<IRecordAnnotation | null>(null);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [openModal, toggleModal] = useModal();
  const viewer = useRef<Viewer | null>(null);
  const xktLoader = useRef<XKTLoaderPlugin | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const treeViewContainerRef = useRef<HTMLDivElement>(null);
  const treeViewRef = useRef<TreeViewPlugin | null>(null);
  const annotations = useRef<AnnotationsPlugin | null>(null);
  const canvasContainerRef = useRef(null);
  const dispatch = useDispatch();
  const currentModel = useSelector((state: any) => state.models.currentModels);
  const currentModalId = useSelector(
    (state: any) => state.models.currentModels?.id,
  );
  const modelRecords = useSelector(
    (state: any) => state.models.currentModels?.records,
  );

  const initialization = () => {
    if (
      canvasRef.current &&
      canvasContainerRef.current &&
      treeViewContainerRef.current
    ) {
      viewer.current = new Viewer({
        canvasElement: canvasRef.current,
        transparent: true,
        dtxEnabled: true,
      });

      if (viewer.current) {
        xktLoader.current = new XKTLoaderPlugin(viewer.current);

        annotations.current = new AnnotationsPlugin(viewer.current, {
          container: canvasContainerRef.current,
          markerHTML:
            "<div class='annotation-marker' style='border-color: {{markerBGColor}};'><span>{{glyph}}</span></div>",
          surfaceOffset: 0.1,
        });

        annotations.current.on("markerClicked", (annotation) => {
          // @ts-ignore
          setCurrentRecord(annotation.getValues().record);
          if (typeof toggleModal === "function") toggleModal();
        });
      }

      treeViewRef.current = new TreeViewPlugin(viewer.current, {
        containerElement: treeViewContainerRef.current,
      });

      const { scene } = viewer.current;

      if (scene) {
        treeViewRef.current.on("nodeTitleClicked", (e) => {
          const objectIds: string[] = [];
          e.treeViewPlugin.withNodeTree(e.treeViewNode, (treeViewNode) => {
            if (treeViewNode.objectId) {
              objectIds.push(treeViewNode.objectId);
            }
          });
          e.treeViewPlugin.unShowNode();
          scene?.setObjectsXRayed(scene.objectIds, true);
          scene?.setObjectsVisible(scene.objectIds, true);
          scene?.setObjectsXRayed(objectIds, false);
          viewer.current?.cameraFlight.flyTo(
            {
              aabb: scene?.getAABB(objectIds),
              duration: 0.5,
            },
            () =>
              setTimeout(() => {
                scene?.setObjectsVisible(scene.xrayedObjectIds, false);
                scene?.setObjectsXRayed(scene.xrayedObjectIds, false);
              }, 500),
          );
        });
      }
    }
  };

  useEffect(() => {
    // @ts-ignore
    dispatch(getModels());
    initialization();
  }, [dispatch]);

  useEffect(() => {
    const annotationArray = modelRecords?.map((record: any) => {
      if (record.annotations)
        return { ...record?.annotations, id: record.id, record };
      return undefined;
    });

    annotationArray?.forEach((annotation: any) => {
      if (annotation) {
        annotations.current?.createAnnotation({
          id: annotation?.id,
          worldPos: JSON.parse(annotation.worldPos),
          eye: JSON.parse(annotation.eye),
          look: JSON.parse(annotation.look),
          up: JSON.parse(annotation.up),
          occludable: true,
          labelShown: false,
          values: {
            glyph: "!",
            markerBGColor: "red",
            record: annotation.record,
          },
        });
      }
    });
  }, [modelRecords]);

  useEffect(() => {
    if (
      xktLoader.current === null ||
      viewer.current === null ||
      !currentModel?.modelFileData?.data
    )
      return undefined;

    const byteArray = base64ToUint8Array(currentModel?.modelFileData?.data);

    const arrayBuffer = byteArray.buffer;

    const model = xktLoader.current.load({
      id: currentModel.id,
      xkt: arrayBuffer,
      saoEnabled: true,
      edges: true,
    });

    model.on("loaded", () => {
      viewer.current?.cameraFlight.flyTo({
        aabb: model.aabb,
        duration: 1,
      });
      // @ts-ignore
      viewer.current.camera.scene.canvas.canvas.addEventListener(
        "contextmenu",
        (e: MouseEvent) => {
          const canvasPos = getCanvasPosFromEvent(e);
          const hit = viewer.current?.scene.pick({
            canvasPos,
            pickSurface: true,
          });
          if (hit?.entity?.isObject) {
            objectContextMenu.context = {
              treeViewPlugin: treeViewRef.current,
              afterShow: () => {
                setShowAction("Objects");
              },
              createRecord: () => {
                if (typeof toggleModal === "function") toggleModal();
                setCurrentAnnotation({
                  modelId: currentModel.id,
                  worldPos: [...hit.worldPos],
                  eye: [...viewer.current!.camera.eye],
                  look: [...viewer.current!.camera.look],
                  up: [...viewer.current!.camera.up],
                  occludable: true,
                  labelShown: false,
                  values: {
                    glyph: "!",
                    markerBGColor: "red",
                  },
                });
              },
              entity: hit.entity,
            };
            objectContextMenu.show(e.pageX, e.pageY);
          }
          e.preventDefault();
        },
      );
    });

    return () => {
      if (viewer.current) model?.destroy();
      annotations.current?.destroy();
    };
  }, [currentModalId]);

  return (
    <div className="w-100 d-flex overflow-hidden">
      {openModal && (
        <RecordModal
          open
          record={currentRecord}
          annotation={currentAnnotation || undefined}
          toggleModal={() => {
            if (typeof toggleModal === "function") toggleModal();
            setCurrentAnnotation(null);
            setCurrentRecord(null);
            // @ts-ignore
            dispatch(getModelById(currentModel.id));
          }}
        />
      )}
      <div className="canvas-container" ref={canvasContainerRef}>
        <Popover handleClick={(actionType) => setShowAction(actionType)} />
        <canvas className="canvas-xeokit" ref={canvasRef} />
      </div>
      <Paper sx={{ p: 3, maxHeight: "100vh", minWidth: "350px" }}>
        <Box
          display="flex"
          flexDirection="column"
          gap={1}
          sx={{
            visibility: showAction === "Objects" ? "visible" : "hidden",
            height: showAction === "Objects" ? "100%" : 0,
            width: showAction === "Objects" ? "100%" : 0,
          }}
        >
          {showAction === "Objects" && (
            <Typography variant="h6">Слои</Typography>
          )}
          <Box
            ref={treeViewContainerRef}
            id="treeViewContainer"
            sx={{
              overflow: "auto",
              height: showAction === "Objects" ? "100%" : 0,
              width: showAction === "Objects" ? "auto" : 0,
            }}
          />
        </Box>
        {showAction === "Models" && <ModelsView />}
      </Paper>
    </div>
  );
};

export default Index;
