import { useEffect } from "react";
import { useTag } from "./use-tag";
import { handleRequest } from "../func";
import { tagService } from "@/service";

export const useTrySetTag = () => {
    const { setTags } = useTag();

    useEffect(() => {
        handleRequest({
            data: null as string | null,
            fetch: tagService.list,
            callback: (data) => {
                setTags(data.tags);
            }
        });
    }, [setTags]);
};