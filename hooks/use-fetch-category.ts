"use client"

import useSWR from 'swr'
import { fetcher } from '@/lib/utils'
import { mapCategories } from '@/api/category/mapping'

export function useGetCategories () {
  const { data, error, isLoading } = useSWR('/products/category-list', fetcher)

  return {
    categories: mapCategories(data),
    isLoading,
    isError: error
  }
}
