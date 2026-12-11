import { useEffect, useState } from "react";
import { A2uiSurface } from "@a2ui/react";
import { MessageProcessor, type ActionPayload } from "@a2ui/web_core";

import { a2uiCatalog } from "./catalog";

type A2uiViewProps = {
  /** 에이전트가 보낸 A2UI 메시지 (createSurface · updateComponents · updateDataModel) */
  messages: readonly unknown[];
  /** 화면에서 action이 일어났을 때 (실제로는 에이전트로 보낼 메시지) */
  onAction?: (action: ActionPayload) => void;
};

/**
 * A2UI 메시지를 커스텀 카탈로그(공통 컴포넌트)로 그립니다.
 * 메시지 형식이 잘못되면 화면 대신 오류 문구를 보여 줍니다.
 */
function A2uiView({ messages, onAction }: A2uiViewProps) {
  const [{ processor, error }] = useState(() => {
    const instance = new MessageProcessor([a2uiCatalog]);
    try {
      instance.processMessages(messages as Parameters<MessageProcessor["processMessages"]>[0]);
      return { processor: instance, error: null as string | null };
    } catch (caught) {
      return { processor: instance, error: caught instanceof Error ? caught.message : String(caught) };
    }
  });

  const [surfaces, setSurfaces] = useState(() =>
    Array.from(processor.model.surfacesMap.values()),
  );

  // 화면에서 일어난 action을 받음 (onAction이 바뀌면 다시 구독)
  useEffect(() => {
    if (!onAction) return;
    const subscription = processor.model.onAction.subscribe(onAction);
    return () => subscription.unsubscribe();
  }, [processor, onAction]);

  useEffect(() => {
    const sync = () => setSurfaces(Array.from(processor.model.surfacesMap.values()));
    const created = processor.onSurfaceCreated(sync);
    const deleted = processor.onSurfaceDeleted(sync);
    return () => {
      created.unsubscribe();
      deleted.unsubscribe();
    };
  }, [processor]);

  if (error) {
    return (
      <p role="alert" className="text-sm text-status-danger-text">
        화면을 그리지 못했습니다: {error}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {surfaces.map((surface) => (
        <A2uiSurface key={surface.id} surface={surface} />
      ))}
    </div>
  );
}

export { A2uiView };
export type { A2uiViewProps };
