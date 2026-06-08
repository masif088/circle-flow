import { CartType, FilterInterface, ProductItemInterface } from "@/types/products";

export const getCartTotal = (cartItems: CartType) => {
  let items = 0;
  if (cartItems.total) items = cartItems.total * cartItems.price;
  return items;
};

export const getallCardTotal = (cartItems: CartType[]): number => {
  return cartItems.reduce((acc, item) => {
    if (item.total) {
      return acc + item.total * item.price;
    }
    return acc;
  }, 0);
};

export const getBrands = (products: ProductItemInterface[]) => {
  const uniqueBrands: string[] = [];
  products.forEach((product) => {
    if (product.tags) {
      product.tags.forEach((tag) => {
        if (uniqueBrands.indexOf(tag) === -1) {
          uniqueBrands.push(tag);
        }
      });
    }
  });
  return uniqueBrands;
};

export const getColors = (products: ProductItemInterface[]) => {
  const uniqueColors: string[] = [];
  products.forEach((product) => {
    if (product.colors) {
      product.colors.forEach((color) => {
        if (uniqueColors.indexOf(color) === -1) {
          uniqueColors.push(color);
        }
      });
    }
  });
  return uniqueColors;
};

export const getGender = (products: ProductItemInterface[]) => {
  const uniqueGender: string[] = [];
  products.forEach((product) => {
    if (product.name) {
      const name = product.name;
      if (uniqueGender.indexOf(name) === -1) {
        uniqueGender.push(name);
      }
    }
  });
  return uniqueGender;
};

export const getVisibleProducts = (
  data: ProductItemInterface[],
  { brand, color, value, sortBy, searchBy, category }: FilterInterface
) => {
  return data

    .filter((product) => {
      let brandMatch;
      if (brand.length === 1) {
        brandMatch = true;
      } else {
        if (product.tags) brandMatch = product.tags.some((tag) => brand.includes(tag));
        else brandMatch = true;
      }

      let colorMatch;
      if (color && product.colors) {
        colorMatch = product.colors.includes(color);
      } else {
        colorMatch = true;
      }

      let CategoryMatch;
      if (category.length === 1) {
        CategoryMatch = true;
      } else {
        if (category && product.name) {
          CategoryMatch = category.includes(product.name);
        } else {
          CategoryMatch = true;
        }
      }
      const startPriceMatch = typeof value.min !== "number" || value.min <= product.price;
      const endPriceMatch = typeof value.max !== "number" || product.price <= value.max;

      const searchByName = searchBy
        ? Object.entries(product).some(([key, val]) => {
            if (key === "description") return false;

            if (typeof val === "string") {
              return val.toLowerCase().includes(searchBy.toLowerCase());
            }

            if (Array.isArray(val)) {
              return val.some(
                (item) => typeof item === "string" && item.toLowerCase().includes(searchBy.toLowerCase())
              );
            }

            return false;
          })
        : true;

      return brandMatch && colorMatch && startPriceMatch && endPriceMatch && searchByName && CategoryMatch;
    })
    .sort((product1, product2) => {
      if (sortBy === "HighestPrices") {
        return product2.price < product1.price ? -1 : 1;
      } else if (sortBy === "LowestPrices") {
        return product2.price > product1.price ? -1 : 1;
      } else {
        return product2.price !== product1.price ? 1 : 1;
      }
    });
};
