import React from "react";
import BasicUseEffect, { ButtonClickFetch, CleanupEffect, DelayedFetch, DependencyEffect, DynamicTitle, EmptyDependencyEffect, EvenCounterEffect, FetchDataSimulation, FetchUsers, InputLogging, MultipleEffects } from "./components/task";
import CounterTitleProject from "./components/counter";
import UserListProject from "./components/user";
import ShowHideTimerProject from "./components/timer";
import SearchFilterProject from "./components/filter";

function App() {
  return (
    <div>
      <BasicUseEffect/>
      <EmptyDependencyEffect />
      <DependencyEffect />
      <MultipleEffects />
      <CleanupEffect />
      <FetchDataSimulation/>
      <DynamicTitle />
      <InputLogging />
      <EvenCounterEffect />
      <FetchUsers />
      <DelayedFetch />
      <ButtonClickFetch />
      <CounterTitleProject />
      <UserListProject />
      <ShowHideTimerProject />
      <SearchFilterProject />
    </div>
  );
}

export default App;