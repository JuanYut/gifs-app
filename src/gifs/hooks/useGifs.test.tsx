import { renderHook } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { useGifs } from "./useGifs";
import { act } from "react";
import * as gifActions from "../actions/get-gifs-by-query.action";

describe("useGifs", () => {
  test("should return default values and methods", () => {
    const { result } = renderHook(() => useGifs());

    expect(result.current.gifs.length).toBe(0);
    expect(result.current.previousTerms.length).toBe(0);
    expect(result.current.gifs.length).toBe(0);
  });

  test("should return list of gifs", async () => {
    const { result } = renderHook(() => useGifs());

    await act(async () => {
      await result.current.handleSearch("yugioh");
    });

    expect(result.current.gifs.length).toBe(10);
  });

  test("should return list of gifs when handleTermClicked is called", async () => {
    const { result } = renderHook(() => useGifs());

    await act(async () => {
      await result.current.handleTermClicked("yugioh");
    });

    expect(result.current.gifs.length).toBe(10);
  });

  test("should return list of gifs from cache", async () => {
    const { result } = renderHook(() => useGifs());

    await act(async () => {
      await result.current.handleTermClicked("yugioh");
    });

    expect(result.current.gifs.length).toBe(10);

    vi.spyOn(gifActions, "getGifsByQuery").mockRejectedValue(
      new Error("This is my custom error..."),
    );

    await act(async () => {
      await result.current.handleTermClicked("yugioh");
    });

    expect(result.current.gifs.length).toBe(10);
  });

  test("should return no more than 8 previous term", async () => {
    const { result } = renderHook(() => useGifs());

    vi.spyOn(gifActions, "getGifsByQuery").mockResolvedValue([]);

    await act(async () => {
      await result.current.handleSearch("yugioh");
    });
    await act(async () => {
      await result.current.handleSearch("yugioh2");
    });
    await act(async () => {
      await result.current.handleSearch("yugioh3");
    });
    await act(async () => {
      await result.current.handleSearch("yugioh4");
    });
    await act(async () => {
      await result.current.handleSearch("yugioh5");
    });
    await act(async () => {
      await result.current.handleSearch("yugioh6");
    });
    await act(async () => {
      await result.current.handleSearch("yugioh7");
    });
    await act(async () => {
      await result.current.handleSearch("yugioh8");
    });
    await act(async () => {
      await result.current.handleSearch("yugioh9");
    });

    expect(result.current.previousTerms.length).toBe(8);
    expect(result.current.previousTerms).toStrictEqual([
      "yugioh9",
      "yugioh8",
      "yugioh7",
      "yugioh6",
      "yugioh5",
      "yugioh4",
      "yugioh3",
      "yugioh2",
    ]);
  });
});
