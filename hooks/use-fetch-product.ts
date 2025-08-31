"use client"

import useSWR from 'swr'
import { fetcher } from '@/lib/utils'
import { mapProduct, mapProductList } from '@/api/product/mapping'
import { Pagination } from '@/types'

export function useGetProducts (pagination: Pagination) {
  const { data, error, isLoading } = useSWR(`/products?skip=${pagination.skip}&limit=10`, fetcher)

  const status = error ? 'error' : isLoading ? 'pending' : 'success' as 'error' | 'pending' | 'success'

  return {
    products: mapProductList(data),
    isLoading,
    isError: error,
    status,
  }
}

export function useGetProductDetail (id: number | string) {
  const { data, error, isLoading } = useSWR(`/products/${id}`, fetcher)

  const status = error ? 'error' : isLoading ? 'pending' : 'success' as 'error' | 'pending' | 'success'

  return {
    product: mapProduct(data),
    isLoading,
    isError: error,
    status,
  }
}
