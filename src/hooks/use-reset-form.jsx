import { useEffect } from 'react';
import { useStore } from 'react-redux';

export const useResetForm = (reset) => {
  const store = useStore(); //доступ к store

  useEffect(() => {
    let currentWasLogout = store.getState().app.wasLogout; //значение поля в store
    return store.subscribe(() => {
      //метод в объекте store, подписка на изменения в state
      let previousWasLogout = currentWasLogout;
      currentWasLogout = store.getState().app.wasLogout;

      if (currentWasLogout !== previousWasLogout) {
        reset(); //вызов функции ReactForm, кот. сбрасывает значение полей
      }
    });
  }, [reset, store]);
};
