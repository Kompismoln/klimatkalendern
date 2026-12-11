import { beforeEach, describe, it, expect } from "vitest";
import { routes } from "@/router";
import { createRouter, createWebHistory, Router } from "vue-router";
import { config, mount } from "@vue/test-utils";
import { Oruga } from "@oruga-ui/oruga-next";
import PopularSearches from "@/components/Home/PopularSearches.vue";
import RouteName from "@/router/name";

config.global.plugins.push(Oruga);

let router: Router;

beforeEach(async () => {
  router = createRouter({
    history: createWebHistory(),
    routes: routes,
  });
});

const generateWrapper = () =>
  mount(PopularSearches, {
    global: {
      plugins: [router],
      stubs: {
        RouterLink: false,
      },
    },
  });

const expectedSearches = ["Malmö", "Stockholm", "Göteborg", "Uppsala", "Gävle"];

describe("PopularSearches", () => {
  it("links every city to a search for it", async () => {
    const wrapper = generateWrapper();
    await wrapper.vm.$nextTick();

    const links = wrapper.findAll("a");
    expect(links.map((link) => link.text())).toEqual(expectedSearches);
    expect(links.map((link) => link.attributes("href"))).toEqual(
      expectedSearches.map(
        (city) =>
          router.resolve({ name: RouteName.SEARCH, query: { search: city } })
            .href
      )
    );
  });

  it("keeps the query already on the page", async () => {
    await router.push({ name: RouteName.SEARCH, query: { page: "2" } });
    const wrapper = generateWrapper();
    await wrapper.vm.$nextTick();

    expect(wrapper.find("a").attributes("href")).toBe(
      router.resolve({
        name: RouteName.SEARCH,
        query: { page: "2", search: "Malmö" },
      }).href
    );
  });
});
