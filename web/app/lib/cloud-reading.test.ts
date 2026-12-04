import {describe,it,expect} from "vitest";
import {canRewrite,newMarks} from "./cloud-reading";
describe("private reading progress",()=>{
 it("never treats unknown or read as eligible for rewriting",()=>{
  expect([undefined,"read","unread","reading"].map(s=>canRewrite(s as Parameters<typeof canRewrite>[0]))).toEqual([false,false,true,true]);
 });
 it("merges only missing, known paper IDs without replacing remote decisions",()=>{
  expect(newMarks(["a","a","b","c","outside"],new Map([["b","unread"],["c","reading"]]),new Set(["a","b","c"]))).toEqual(["a"]);
 });
 it("does not turn an empty browser into an unread list",()=>{
  expect(newMarks([],new Map([["a","read"]]),new Set(["a","b"]))).toEqual([]);
 });
});
