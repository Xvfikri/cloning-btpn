export default defineAppConfig({
  ui: {
    dropdownMenu: {
      slots: {
        content:
          'min-w-32 bg-white shadow-lg rounded-md overflow-hidden data-[state=open]:animate-[scale-in_100ms_ease-out] data-[state=closed]:animate-[scale-out_100ms_ease-in] origin-(--reka-dropdown-menu-content-transform-origin) flex flex-col',
        viewport: 'relative scroll-py-1 overflow-y-auto flex-1',
        item:
          'group relative w-full flex items-center select-none outline-none px-3 py-2 text-orange-500 font-medium hover:text-orange-500 hover:font-bold hover:bg-gray-100 transition-colors rounded-md',
        itemLabel: 'truncate'
      },
      variants: {
        active: {
          true: {
            item: 'text-orange-500 font-bold bg-gray-100 rounded-md'
          },
          false: {
            item: 'text-orange-500 font-medium hover:text-orange-500 hover:font-bold hover:bg-gray-100'
          }
        }
      },
      defaultVariants: {
        size: 'md',
        active: false
      }
    }
  }
})
