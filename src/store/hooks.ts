// esto evita tener eque tipar dispatch y useSelector en cada componente

import { useDispatch, useSelector} from 'react-redux';

import type {RootState, AppDispatch} from './store';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export const useAppSelector = useSelector.withTypes<RootState>();

