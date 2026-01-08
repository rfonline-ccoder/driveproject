/*
 Navicat Premium Dump SQL

 Source Server         : gta
 Source Server Type    : MySQL
 Source Server Version : 100432 (10.4.32-MariaDB)
 Source Host           : localhost:3306
 Source Schema         : onyx

 Target Server Type    : MySQL
 Target Server Version : 100432 (10.4.32-MariaDB)
 File Encoding         : 65001

 Date: 14/10/2025 14:16:14
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for container_rate_entity
-- ----------------------------
DROP TABLE IF EXISTS `container_rate_entity`;
CREATE TABLE `container_rate_entity`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `containerID` int NOT NULL DEFAULT 0,
  `playerID` int NOT NULL DEFAULT 0,
  `rate` int NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 15 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of container_rate_entity
-- ----------------------------

SET FOREIGN_KEY_CHECKS = 1;
